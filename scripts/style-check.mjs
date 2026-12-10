import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /accessibility/i }).click();
await page.waitForTimeout(800);
const info = await page.evaluate(() => {
  const aside = document.querySelector('aside[aria-label="Accessibility and learning preferences"]');
  if (!aside) return null;
  const cs = getComputedStyle(aside);
  return { bg: cs.backgroundColor, opacity: cs.opacity, className: aside.className };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
