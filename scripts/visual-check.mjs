import { chromium } from "playwright-core";
import fs from "fs";

const out = "C:/Users/Admin/AppData/Local/Temp/opencode/kepler-shots";
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

const targets = [
  { name: "landing", url: "http://localhost:3000/", full: true },
  { name: "student", url: "http://localhost:3000/student", full: true },
  { name: "teacher", url: "http://localhost:3000/teacher", full: true },
  { name: "map", url: "http://localhost:3000/student/map", full: true },
  { name: "insights", url: "http://localhost:3000/student/insights", full: true },
  { name: "method", url: "http://localhost:3000/method", full: true },
];

for (const target of targets) {
  await page.goto(target.url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1200);
  await page.screenshot({
    path: `${out}/${target.name}.png`,
    fullPage: target.full,
  });
  console.log(`shot ${target.name}`);
}

// mobile landing
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const mpage = await mobile.newPage();
mpage.on("pageerror", (err) => errors.push(`mobile pageerror: ${err.message}`));
await mpage.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await mpage.waitForTimeout(1000);
await mpage.screenshot({ path: `${out}/student-mobile.png`, fullPage: true });
console.log("shot student-mobile");

await browser.close();
console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "NO PAGE ERRORS");
