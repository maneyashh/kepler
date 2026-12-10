import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const BASE = "http://localhost:3000";
const OUT = `${process.env.LOCALAPPDATA}\\Temp\\opencode\\kepler-shots4`;
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const report = {};

async function reset() {
  await fetch(`${BASE}/api/demo/reset`, { method: "POST" });
}

await reset();
await page.goto(`${BASE}/student`, { waitUntil: "networkidle" });
await page.waitForTimeout(600);
const measure = () =>
  page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const paragraph = document.querySelector("p");
    const label = document.querySelector(".label");
    return {
      h1Font: h1 ? getComputedStyle(h1).fontSize : null,
      h1Height: h1 ? Math.round(h1.getBoundingClientRect().height) : null,
      paragraphFont: paragraph ? getComputedStyle(paragraph).fontSize : null,
      labelFont: label ? getComputedStyle(label).fontSize : null,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    };
  });
report.largeTextBefore = await measure();

await page.getByRole("button", { name: /accessibility/i }).click();
await page.waitForTimeout(400);
await page.getByRole("switch", { name: /Larger text/ }).click();
await page.waitForTimeout(600);
report.largeTextAfter = await measure();
await page.screenshot({ path: `${OUT}/large-text.png`, fullPage: false });
await page.getByRole("button", { name: "Done" }).click();
await page.waitForTimeout(300);

await page.goto(`${BASE}/student/map`, { waitUntil: "networkidle" });
await page.waitForTimeout(600);
const select = page.getByLabel("Choose a star");
report.starSelectVisible = await select.isVisible();
await select.selectOption("photosynthesis");
await page.waitForTimeout(400);
report.starSelectChanged = await page.getByRole("heading", { name: "Photosynthesis" }).first().isVisible();
await page.screenshot({ path: `${OUT}/map-select.png`, fullPage: false });

await page.goto(`${BASE}/teacher`, { waitUntil: "networkidle" });
await page.waitForTimeout(600);
await page.getByRole("button", { name: /Maya Chen/ }).click();
await page.waitForTimeout(400);
report.drawerOpen = await page.getByRole("button", { name: "Close student detail" }).isVisible();
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
report.drawerClosedByEscape = !(await page
  .getByRole("button", { name: "Close student detail" })
  .isVisible()
  .catch(() => false));

const notFound = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const response = await notFound.goto(`${BASE}/student/session/does-not-exist`, {
  waitUntil: "networkidle",
});
await notFound.waitForTimeout(400);
report.notFound = {
  status: response?.status(),
  heading: await notFound.getByRole("heading", { name: /This corner is empty/ }).isVisible(),
  backLink: await notFound.getByRole("link", { name: /Back to my sky/ }).isVisible(),
};
await notFound.screenshot({ path: `${OUT}/not-found.png`, fullPage: false });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await reset();
await mobile.goto(`${BASE}/student`, { waitUntil: "networkidle" });
await mobile.waitForTimeout(500);
await mobile.getByRole("button", { name: /accessibility/i }).click();
await mobile.waitForTimeout(400);
await mobile.getByRole("switch", { name: /Larger text/ }).click();
await mobile.waitForTimeout(500);
const mobileMeasure = () =>
  mobile.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    h1Font: getComputedStyle(document.querySelector("h1")).fontSize,
  }));
report.mobileLargeText = await mobileMeasure();
await mobile.screenshot({ path: `${OUT}/large-text-mobile.png`, fullPage: false });
await reset();

console.log(JSON.stringify(report, null, 2));
await browser.close();
