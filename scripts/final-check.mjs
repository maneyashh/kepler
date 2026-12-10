import { chromium } from "playwright-core";
import fs from "fs";

const out = "C:/Users/Admin/AppData/Local/Temp/opencode/kepler-shots";
fs.mkdirSync(out, { recursive: true });

async function reset() {
  try {
    await fetch("http://localhost:3000/api/demo/reset", { method: "POST" });
  } catch {}
}

await reset();

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

await page.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await page.waitForTimeout(900);

await page.keyboard.press("Tab");
const skipLink = await page.evaluate(() => {
  const active = document.activeElement;
  return {
    text: active?.textContent?.trim() ?? null,
    href: active?.getAttribute("href") ?? null,
  };
});
console.log("first tab stop:", skipLink);

const inertClosed = await page.evaluate(() => {
  const panel = document.querySelector('[aria-label="Accessibility and learning preferences"]');
  return panel ? panel.hasAttribute("inert") : null;
});
await page.getByRole("button", { name: /accessibility/i }).click();
await page.waitForTimeout(500);
const inertOpen = await page.evaluate(() => {
  const panel = document.querySelector('[aria-label="Accessibility and learning preferences"]');
  return panel ? panel.hasAttribute("inert") : null;
});
console.log("accessibility inert (closed, open):", inertClosed, inertOpen);
await page.keyboard.press("Escape");
await page.waitForTimeout(400);

await page.getByRole("button", { name: "Start" }).first().click();
await page.waitForURL(/\/student\/session\//, { timeout: 30000 });
await page.waitForTimeout(900);

async function send(text) {
  const composer = page.getByPlaceholder("Type what you notice…");
  await composer.fill(text);
  const response = page.waitForResponse(
    (res) => res.url().includes("/message") && res.request().method() === "POST",
    { timeout: 45000 },
  );
  await page.keyboard.press("Enter");
  await response;
  await page.waitForTimeout(1000);
}

for (const answer of [
  "1/4",
  "The 1/3 piece is bigger because thirds are bigger pieces",
  "More cuts means smaller pieces",
  "2/3, because fifths are smaller than thirds",
]) {
  await send(answer);
}

const reflection = page.getByPlaceholder("What feels different now? One sentence is plenty.");
await reflection.fill("More pieces means smaller pieces, so 1/3 is bigger than 1/4.");
await page.getByRole("button", { name: "Finish this mission" }).click();
await page.waitForTimeout(3000);

const modal = page.getByRole("dialog", { name: "Mission complete" });
console.log("completion visible:", await modal.isVisible());
const completionScrollLock = await page.evaluate(() => document.documentElement.style.overflow);
let completionTrap = true;
for (let index = 0; index < 18; index += 1) {
  await page.keyboard.press("Tab");
  const inside = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"][aria-label="Mission complete"]');
    return Boolean(dialog && document.activeElement && dialog.contains(document.activeElement));
  });
  if (!inside) completionTrap = false;
}
console.log("completion focus trap, scroll lock:", completionTrap, completionScrollLock);
const modalText = (await modal.innerText()).replace(/\s+/g, " ");
console.log("completion:", modalText.slice(0, 500));
await page.screenshot({ path: `${out}/final-complete-2.png`, fullPage: false, caret: "initial" });
await page.keyboard.press("Escape");
await page.waitForTimeout(400);
console.log("completion closed by escape:", !(await modal.isVisible().catch(() => false)));
console.log(
  "scroll restored after completion:",
  await page.evaluate(() => document.documentElement.style.overflow === ""),
);

await page.goto("http://localhost:3000/student/insights", { waitUntil: "networkidle" });
await page.waitForTimeout(900);
await page.screenshot({ path: `${out}/final-insights.png`, fullPage: true, caret: "initial" });

await page.goto("http://localhost:3000/student/map", { waitUntil: "networkidle" });
await page.waitForTimeout(900);
await page.screenshot({ path: `${out}/final-map-2.png`, fullPage: true, caret: "initial" });

await browser.close();
await reset();
console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "NO PAGE ERRORS");
