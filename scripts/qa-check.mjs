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

// --- Student home ---
await page.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await page.waitForTimeout(700);
await page.screenshot({ caret: "initial", path: `${out}/final-student.png`, fullPage: true });

// --- Check-in ---
await page.getByRole("button", { name: "Check in" }).first().click();
await page.waitForTimeout(500);
await page.screenshot({ caret: "initial", path: `${out}/final-checkin.png`, fullPage: false });
await page.getByRole("button", { name: "Energy 4 of 5" }).click();
await page.getByRole("button", { name: "How heavy today feels 2 of 5" }).click();
await page.getByRole("button", { name: "45 min" }).click();
await page.getByPlaceholder("Long day. Practice was cancelled. Quiz on Friday.").fill(
  "Feeling better after lunch. 45 minutes before practice.",
);
const checkinResponse = page.waitForResponse(
  (res) => res.url().includes("/api/checkin") && res.request().method() === "POST",
);
await page.getByRole("button", { name: /Replan today's orbit/ }).click();
await checkinResponse;
await page.waitForTimeout(1800);
await page.screenshot({ caret: "initial", path: `${out}/final-checkin-after.png`, fullPage: true });
console.log("checkin replanned");

await reset();

// --- Accessibility ---
await page.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /accessibility/i }).click();
await page.waitForTimeout(700);
await page.screenshot({ caret: "initial", path: `${out}/final-access.png`, fullPage: false });
await page.getByRole("switch", { name: /Dyslexia-friendly type/ }).click();
await page.getByRole("switch", { name: /Larger text/ }).click();
await page.getByRole("switch", { name: /High contrast/ }).click();
await page.waitForTimeout(700);
await page.screenshot({ caret: "initial", path: `${out}/final-access-on.png`, fullPage: false });
await page.getByRole("button", { name: "Close accessibility panel" }).click();
await page.waitForTimeout(500);
await page.screenshot({ caret: "initial", path: `${out}/final-student-accessible.png`, fullPage: false });
console.log("accessibility toggled");

await reset();

// --- Session completion ---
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
  await page.waitForTimeout(1100);
}

for (const answer of [
  "1/4",
  "The 1/3 piece is bigger because thirds are bigger pieces",
  "I think I see it. More cuts means smaller pieces.",
  "2/3, because fifths are smaller than thirds",
]) {
  await send(answer);
}
const textarea = page.getByPlaceholder("In one sentence, what changed in how you see it?");
await textarea.fill("More pieces means smaller pieces, so 1/3 is bigger than 1/4.");
await page.getByRole("button", { name: "Complete orbit" }).click();
await page.waitForTimeout(3200);
await page.screenshot({ caret: "initial", path: `${out}/final-complete.png`, fullPage: false });
const completion = await page
  .locator("text=Orbit complete")
  .locator("xpath=ancestor::div[contains(@class,'max-w-')][1]")
  .innerText()
  .catch(() => "");
console.log("completion text:", completion.replace(/\s+/g, " ").slice(0, 400));

await reset();

// --- Teacher ---
await page.goto("http://localhost:3000/teacher", { waitUntil: "networkidle" });
await page.waitForTimeout(700);
await page.screenshot({ caret: "initial", path: `${out}/final-teacher.png`, fullPage: true });
const lessonResponse = page.waitForResponse(
  (res) => res.url().includes("/api/teacher/lesson") && res.request().method() === "POST",
  { timeout: 60000 },
);
await page.getByRole("button", { name: /Regenerate with AI/ }).click();
await lessonResponse;
await page.waitForTimeout(1200);
await page.screenshot({ caret: "initial", path: `${out}/final-teacher-lesson.png`, fullPage: false });
await page.getByRole("button", { name: /Maya Chen/ }).first().click();
await page.waitForTimeout(800);
await page.screenshot({ caret: "initial", path: `${out}/final-teacher-drawer.png`, fullPage: false });
console.log("teacher lesson + drawer");

// --- Map ---
await page.goto("http://localhost:3000/student/map?concept=photosynthesis", {
  waitUntil: "networkidle",
});
await page.waitForTimeout(900);
await page.screenshot({ caret: "initial", path: `${out}/final-map.png`, fullPage: true });

// --- Mobile ---
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const mpage = await mobile.newPage();
mpage.on("pageerror", (err) => errors.push(`mobile pageerror: ${err.message}`));
await mpage.goto("http://localhost:3000/student", { waitUntil: "networkidle" });
await mpage.waitForTimeout(900);
await mpage.screenshot({ caret: "initial", path: `${out}/final-student-mobile.png`, fullPage: true });
await mpage.goto("http://localhost:3000/teacher", { waitUntil: "networkidle" });
await mpage.waitForTimeout(900);
await mpage.screenshot({ caret: "initial", path: `${out}/final-teacher-mobile.png`, fullPage: true });
console.log("mobile shots");

await browser.close();
await reset();
console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "NO PAGE ERRORS");
