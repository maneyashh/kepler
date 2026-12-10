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

await page.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Start" }).first().click();
await page.waitForURL(/\/student\/session\//, { timeout: 30000 });
await page.waitForTimeout(900);

async function send(text) {
  const composer = page.getByPlaceholder("Say what you notice…");
  await composer.fill(text);
  const response = page.waitForResponse(
    (res) => res.url().includes("/message") && res.request().method() === "POST",
    { timeout: 45000 },
  );
  await page.keyboard.press("Enter");
  await response;
  await page.waitForTimeout(1200);
}

const answers = [
  "1/4",
  "The 1/3 piece is bigger because thirds are bigger pieces",
  "I think I see it. More cuts means smaller pieces.",
  "2/3, because fifths are smaller than thirds",
];

for (let i = 0; i < answers.length; i += 1) {
  await send(answers[i]);
  await page.screenshot({ path: `${out}/session-${i + 1}.png`, fullPage: false });
  console.log(`sent turn ${i + 1}`);
}

const textarea = page.getByPlaceholder("In one sentence, what changed in how you see it?");
console.log("reflection textarea count:", await textarea.count());
if (await textarea.count()) {
  await textarea.fill("More pieces means smaller pieces, so 1/3 is bigger than 1/4.");
  await page.screenshot({ path: `${out}/session-reflect.png`, fullPage: false });
  await page.getByRole("button", { name: "Complete orbit" }).click();
  await page.waitForTimeout(3200);
  await page.screenshot({ path: `${out}/session-complete.png`, fullPage: false });
}

await browser.close();
console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "NO PAGE ERRORS");
