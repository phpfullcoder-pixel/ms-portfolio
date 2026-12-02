const { chromium } = require("playwright");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const projects = [
  ["bajaao", "https://www.bajaao.com/"],
  ["asteradvice", "https://www.asteradvice.com/"],
  ["optica-africa", "https://optica.africa/"],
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
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(5000);
      const pngPath = path.join(outputDir, `${name}.png`);
      await page.screenshot({ path: pngPath, fullPage: false });
      await sharp(pngPath).webp({ quality: 82 }).toFile(path.join(outputDir, `${name}.webp`));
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
