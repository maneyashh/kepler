import { chromium } from "playwright-core";

const BASE = "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

await fetch(`${BASE}/api/demo/reset`, { method: "POST" });
await page.goto(`${BASE}/student`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
await page.getByRole("button", { name: /accessibility/i }).click();
await page.waitForTimeout(400);
await page.getByRole("switch", { name: /Larger text/ }).click();
await page.waitForTimeout(500);

const offenders = await page.evaluate(() => {
  const width = window.innerWidth;
  const list = [];
  for (const el of document.querySelectorAll("body *")) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.right > width + 0.5) {
      const style = getComputedStyle(el);
      list.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || "").toString().slice(0, 120),
        text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        position: style.position,
      });
    }
  }
  return list.slice(0, 20);
});
console.log(JSON.stringify({ scrollWidth: await page.evaluate(() => document.documentElement.scrollWidth), offenders }, null, 2));

await page.getByRole("button", { name: "Done" }).click();
await page.waitForTimeout(400);
const closedOffenders = await page.evaluate(() => {
  const width = window.innerWidth;
  const list = [];
  for (const el of document.querySelectorAll("body *")) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.right > width + 0.5) {
      list.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className || "").toString().slice(0, 120),
        text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
      });
    }
  }
  return list.slice(0, 20);
});
console.log(JSON.stringify({ scrollWidth: await page.evaluate(() => document.documentElement.scrollWidth), closedOffenders }, null, 2));
await page.screenshot({ path: `${process.env.LOCALAPPDATA}\\Temp\\opencode\\kepler-shots4\\mobile-closed.png`, fullPage: false });
await browser.close();
