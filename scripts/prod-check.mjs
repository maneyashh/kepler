import { chromium } from "playwright-core";
import fs from "fs";

const out = "C:/Users/Admin/AppData/Local/Temp/opencode/kepler-shots";
fs.mkdirSync(out, { recursive: true });
try {
  await fetch("http://localhost:3000/api/demo/reset", { method: "POST" });
} catch {}

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktop.newPage();
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`desktop: ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`desktop pageerror: ${err.message}`));

for (const [name, url] of [
  ["prod-student", "/student"],
  ["prod-teacher", "/teacher"],
  ["prod-method", "/method"],
  ["prod-landing", "/"],
]) {
  await page.goto(`http://localhost:3000${url}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true, caret: "initial" });
  console.log("shot", name);
}

// Mobile session
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const mpage = await mobile.newPage();
mpage.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`mobile: ${msg.text()}`);
});
mpage.on("pageerror", (err) => errors.push(`mobile pageerror: ${err.message}`));

await mpage.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await mpage.waitForTimeout(1000);
await mpage.getByRole("button", { name: "Start" }).first().click();
await mpage.waitForURL(/\/student\/session\//, { timeout: 30000 });
await mpage.waitForTimeout(1200);
await mpage.screenshot({ path: `${out}/prod-session-mobile-1.png`, fullPage: false, caret: "initial" });

const composer = mpage.getByPlaceholder("Say what you notice…");
await composer.fill("1/4");
const response = mpage.waitForResponse(
  (res) => res.url().includes("/message") && res.request().method() === "POST",
  { timeout: 45000 },
);
await mpage.keyboard.press("Enter");
await response;
await mpage.waitForTimeout(1200);
await mpage.screenshot({ path: `${out}/prod-session-mobile-2.png`, fullPage: false, caret: "initial" });
console.log("mobile session shots");

await browser.close();
try {
  await fetch("http://localhost:3000/api/demo/reset", { method: "POST" });
} catch {}
console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "NO PAGE ERRORS");
