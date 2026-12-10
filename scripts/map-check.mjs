import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
await page.screenshot({ path: "C:/Users/Admin/AppData/Local/Temp/opencode/kepler-shots/student-now.png", fullPage: true, caret: "initial" });
const info = await page.evaluate(() => {
  const canvases = [...document.querySelectorAll("canvas")];
  return canvases.map((c) => ({ w: c.width, h: c.height, cw: c.style.width, ch: c.style.height, rect: c.getBoundingClientRect().toJSON() }));
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
