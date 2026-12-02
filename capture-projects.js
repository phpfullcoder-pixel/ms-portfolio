const { chromium } = require("playwright");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const projects = [
  ["newoptics", "http://newoptics.be/"],
  ["ookii", "https://ookii.eu/"],
  ["cassari", "https://cassari.be/"],
  ["francsarabia", "https://francsarabia.com/"],
  ["harmonyfashion", "https://harmonyfashion.be/"],
  ["landhuis-isamar", "https://www.landhuis-isamar.be/"],
  ["chmstore", "https://chmstore.com/"],
  ["collectionaa", "https://collectionaa.com/"],
  ["universalsoftech", "https://universalsoftech.com/"],
  ["tuinrama", "https://tuinrama.be/"],
  ["rvb", "https://rvb.be/"],
  ["kryptorevolution", "https://kryptorevolution.de/"],
  ["crypto-news-flash", "https://www.crypto-news-flash.com/"],
  ["villa-granada", "https://villa-granada.com/"],
  ["catsit", "https://catsit.be/"],
  ["apartamentos-casa-miguel", "https://apartamentoscasamiguel.com/"],
  ["arborworx", "https://arborworx.be/"],
  ["lecomptoir", "https://lecomptoir.tn/"],
  ["huishoudhulpvlaanderen", "https://huishoudhulpvlaanderen.be/"],
  ["janssentrack", "https://www.janssentrack.be/"],
  ["mueblesmuare", "https://mueblesmuare.com/"],
  ["naturalwaxing", "https://naturalwaxing.co.uk/"],
  ["priorityeurope", "https://www.priorityeurope.com/"],
  ["residentiekerkebergen", "https://www.residentiekerkebergen.be/"],
  ["shoppingenlignedr", "https://shoppingenlignedr.com/"],
  ["android", "https://android.be/"],
  ["balaq", "https://balaq.es/"],
];

(async () => {
  const outputDir = path.join(__dirname, "assets", "projects");
  fs.mkdirSync(outputDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const missing = [];

  for (const [name, url] of projects) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });

    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
      await page.waitForTimeout(1200);
      const pngPath = path.join(outputDir, `${name}.png`);
      await page.screenshot({ path: pngPath, fullPage: false });
      await sharp(pngPath)
        .webp({ quality: 82 })
        .toFile(path.join(outputDir, `${name}.webp`));
      fs.unlinkSync(pngPath);
      console.log(`Captured ${name}`);
    } catch (error) {
      missing.push(`${name}: ${url}`);
      console.log(`Missing ${name}: ${error.message}`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  fs.writeFileSync(
    path.join(__dirname, "missing-screenshots.txt"),
    missing.length ? missing.join("\n") : "No missing screenshots.",
  );
})();
