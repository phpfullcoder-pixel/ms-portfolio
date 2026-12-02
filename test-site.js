const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless:true });
  const page = await browser.newPage({ viewport:{ width:1440, height:900 } });
  const consoleErrors = [];
  page.on("console", message => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  await page.goto("http://localhost:8080/", { waitUntil:"networkidle" });

  const heroVisual = page.locator(".hero-visual");
  const heroBox = await heroVisual.boundingBox();
  await page.mouse.move(heroBox.x + heroBox.width * .8, heroBox.y + heroBox.height * .3);
  const heroTilt = await heroVisual.evaluate(element => element.style.getPropertyValue("--hero-rotate-y"));
  if (!heroTilt || heroTilt === "0deg") throw new Error("Hero 3D pointer tilt did not respond");
  const orbitAnimation = await heroVisual.evaluate(element => getComputedStyle(element, "::after").animationName);
  if (orbitAnimation !== "orbitSpin") throw new Error(`Hero 3D orbit is missing: ${orbitAnimation}`);
  await page.mouse.move(10, 10);

  const cards = await page.locator(".project-card").count();
  if (cards !== 30) throw new Error(`Expected 30 project cards, found ${cards}`);

  await page.getByRole("button", { name:"WordPress", exact:true }).click();
  const wordpressCards = await page.locator(".project-card").count();
  if (!wordpressCards) throw new Error("WordPress filter returned no projects");

  await page.getByRole("button", { name:"Shopify", exact:true }).click();
  const shopifyNames = await page.locator(".project-card h3").allTextContents();
  for (const name of ["Bajaao", "Aster Advice", "Optica Africa"]) {
    if (!shopifyNames.includes(name)) throw new Error(`Shopify filter is missing ${name}`);
  }

  await page.getByRole("button", { name:"PrestaShop", exact:true }).click();
  const prestashopNames = await page.locator(".project-card h3").allTextContents();
  if (prestashopNames.length !== 2) {
    throw new Error(`Expected 2 PrestaShop projects, found ${prestashopNames.length}`);
  }
  for (const name of ["Tuinrama", "Harmony Fashion"]) {
    if (!prestashopNames.includes(name)) throw new Error(`PrestaShop filter is missing ${name}`);
  }

  await page.getByRole("button", { name:"All Projects", exact:true }).click();
  await page.locator("[data-project]").first().click();
  await page.locator("#project-modal:not([hidden])").waitFor();
  await page.keyboard.press("Escape");
  if (!(await page.locator("#project-modal").isHidden())) throw new Error("Escape did not close modal");

  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise(resolve => setTimeout(resolve, 80));
    }
  });
  await page.locator("img").evaluateAll(images => images.forEach(image => { image.loading = "eager"; }));
  await page.waitForFunction(() => Array.from(document.images).every(image => image.complete), null, { timeout:15000 });
  const brokenImages = await page.locator("img").evaluateAll(images =>
    images.filter(image => !image.complete || image.naturalWidth === 0).map(image => image.src)
  );
  if (brokenImages.length) throw new Error(`Broken images: ${brokenImages.join(", ")}`);
  const kryptoPreview = await page.locator(".project-card")
    .filter({ hasText:"Krypto Revolution" })
    .locator("img")
    .evaluate(image => ({ src:image.currentSrc, width:image.naturalWidth, height:image.naturalHeight }));
  if (!kryptoPreview.src.includes("v=2") || kryptoPreview.width !== 1704 || kryptoPreview.height !== 867) {
    throw new Error(`Krypto Revolution is not using the refreshed screenshot: ${JSON.stringify(kryptoPreview)}`);
  }
  if (consoleErrors.length) throw new Error(`Console errors: ${consoleErrors.join(", ")}`);

  await page.setViewportSize({ width:390, height:844 });
  await page.reload({ waitUntil:"networkidle" });
  await page.locator(".menu-toggle").click();
  if (!(await page.locator(".nav-links").evaluate(element => element.classList.contains("open")))) {
    throw new Error("Mobile navigation did not open");
  }
  await page.locator(".menu-toggle").click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);

  await page.screenshot({ path:"portfolio-validation-mobile.png", fullPage:false });
  await page.setViewportSize({ width:1440, height:900 });
  await page.reload({ waitUntil:"networkidle" });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator(".hero-visual.visible").waitFor();
  await page.waitForTimeout(700);
  await page.screenshot({ path:"portfolio-validation-desktop.png", fullPage:false });

  console.log(`Validated ${cards} projects, filters, modal, mobile navigation and image loading.`);
  await browser.close();
})();
