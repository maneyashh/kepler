import { chromium } from "playwright-core";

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
page.on("pageerror", (err) => errors.push(err.message));

await page.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /accessibility/i }).click();
await page.waitForTimeout(400);
await page.getByRole("button", { name: "Español" }).click();
await page.waitForTimeout(900);
await page.getByRole("button", { name: "Done" }).click();
await page.waitForTimeout(600);

await page.getByRole("button", { name: "Start" }).first().click();
await page.waitForURL(/\/student\/session\//, { timeout: 30000 });
await page.waitForTimeout(900);

const opening = await page.locator("body").innerText();
console.log("opening Spanish:", opening.includes("antes de tocar reglas"));

const composer = page.getByPlaceholder("Say what you notice…");
await composer.fill("1/4");
const response = page.waitForResponse(
  (res) => res.url().includes("/message") && res.request().method() === "POST",
  { timeout: 45000 },
);
await page.keyboard.press("Enter");
await response;
await page.waitForTimeout(1200);

const tutorParas = page.locator("p.whitespace-pre-wrap");
const count = await tutorParas.count();
const lastTutor = count > 0 ? await tutorParas.nth(count - 1).innerText() : "";
console.log("last tutor:", lastTutor.replace(/\s+/g, " "));
const spanishSignals = ["denominador", "fracción", "piezas", "más", "corta", "entero"];
const hits = spanishSignals.filter((word) => lastTutor.toLowerCase().includes(word));
console.log("Spanish reply signals:", hits.join(", ") || "none");
await page.screenshot({
  path: "C:/Users/Admin/AppData/Local/Temp/opencode/kepler-shots/final-spanish.png",
  fullPage: false,
  caret: "initial",
});

await browser.close();
await reset();
console.log(errors.length ? `ERRORS: ${errors.join(" | ")}` : "NO PAGE ERRORS");
