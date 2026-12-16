// Visual + accessibility check for the platform.
// Usage: node scripts/visual-check.mjs
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const OUT = "C:/Users/Admin/AppData/Local/Temp/opencode/kepler-platform-shots";
const AXE = "node_modules/axe-core/axe.min.js";

mkdirSync(OUT, { recursive: true });

const email = `visual.${Date.now()}@kepler.test`;
const password = "kepler-visual-123";
const clientIp = `visual-${Date.now()}`;

const signup = await fetch(`${BASE}/api/auth/signup`, {
  method: "POST",
  headers: { "content-type": "application/json", "x-forwarded-for": clientIp },
  body: JSON.stringify({
    name: "Aarav Sharma",
    email,
    password,
    grade: 10,
    guardianName: "Priya Sharma",
    guardianEmail: "priya@example.com",
    consent: true,
  }),
});
if (!signup.ok) {
  console.error("signup failed", signup.status, await signup.text());
  process.exit(1);
}
const rawCookie = signup.headers.getSetCookie()[0].split(";")[0];
const [cookieName, cookieValue] = rawCookie.split("=");

async function api(path, body) {
  const response = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", cookie: rawCookie },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  try {
    return { ok: response.ok, status: response.status, body: JSON.parse(text) };
  } catch {
    return { ok: response.ok, status: response.status, body: { raw: text } };
  }
}

const onboarding = await api("/api/onboarding", {
  grade: 10,
  examDate: null,
  settings: {
    dyslexia: false,
    readAloud: false,
    highContrast: false,
    reduceMotion: true,
    lowBandwidth: false,
    largeText: false,
    language: "en",
  },
});
if (!onboarding.ok) {
  console.error("onboarding failed", JSON.stringify(onboarding.body));
  process.exit(1);
}

// Give the fresh account an honest activity trail so Progress shows real pace
// data rather than an empty shell.
for (const [itemId, answerIndex] of [
  ["10-real-hcf-bp1", 2],
  ["10-real-fta-bp1", 1],
  ["10-real-irrational-bp1", 1],
  ["10-trig-ratios-bp1", 1],
  ["10-trig-ratios-bp2", 2],
]) {
  await api("/api/quiz/answer", { itemId, answerIndex, ms: 4200 });
}

for (const [chapterId, practiceCount] of [
  ["10-real-numbers", 4],
  ["10-polynomials", 3],
  ["10-trigonometry", 3],
  ["10-quadratics", 2],
]) {
  await api("/api/study/event", { type: "notes_view", chapterId });
  const practice = await api("/api/practice", { chapterId });
  const items = practice.body.items ?? [];
  for (const [index, item] of items.slice(0, practiceCount).entries()) {
    await api("/api/study/event", {
      type: index % 2 === 0 ? "practice_solved" : "practice_revealed",
      chapterId,
      itemId: item.id,
      topic: item.topic,
      seconds: 50 + index * 35,
    });
  }
}

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

const errors = [];

async function newPage(viewport = { width: 1440, height: 900 }, useAuth = true) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  if (useAuth) {
    await context.addCookies([
      { name: cookieName, value: cookieValue, domain: "localhost", path: "/" },
    ]);
  }
  const page = await context.newPage();
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  return { context, page };
}

async function shot(page, name, full = true) {
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (overflow > 1) errors.push(`horizontal overflow on ${name}: ${overflow}px`);
  console.log(`shot ${name}${overflow > 1 ? ` (overflow ${overflow})` : ""}`);
}

async function axe(page, name) {
  await page.addScriptTag({ path: AXE });
  const result = await page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    return await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
    });
  });
  const serious = result.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact),
  );
  console.log(`axe ${name}: ${result.violations.length} violations (${serious.length} serious)`);
  for (const violation of serious.slice(0, 4)) {
    console.log(`  - ${violation.id}: ${violation.nodes.length} node(s) — ${violation.help}`);
    errors.push(`axe ${name}: ${violation.id} (${violation.nodes.length})`);
  }
  return serious.length;
}

// Public pages
{
  const { context, page } = await newPage({ width: 1440, height: 900 }, false);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await shot(page, "01-landing");
  await axe(page, "landing");
  await page.goto(`${BASE}/signup`, { waitUntil: "networkidle" });
  await shot(page, "02-signup", false);
  await axe(page, "signup");
  await context.close();
}

// Signed-in pages
{
  const { context, page } = await newPage();
  await page.goto(`${BASE}/app`, { waitUntil: "networkidle" });
  await shot(page, "03-today");
  await axe(page, "today");

  await page.goto(`${BASE}/app/chapters`, { waitUntil: "networkidle" });
  await shot(page, "04-chapters");
  await axe(page, "chapters");

  await page.goto(`${BASE}/app/chapters/10-real-numbers/notes`, { waitUntil: "networkidle" });
  await shot(page, "05-notes");
  await axe(page, "notes");

  await page.goto(`${BASE}/app/chapters/10-real-numbers/notes#formulas`, { waitUntil: "networkidle" });
  await shot(page, "06-formula-sheet", false);

  await page.goto(`${BASE}/app/chapters/10-real-numbers/map`, { waitUntil: "networkidle" });
  await shot(page, "07-mind-map");
  await axe(page, "mind-map");

  await page.goto(`${BASE}/app/chapters/10-life-processes/notes`, { waitUntil: "networkidle" });
  await shot(page, "07b-science-biology-notes");
  await axe(page, "science-biology-notes");

  await page.goto(`${BASE}/app/chapters/10-light/notes`, { waitUntil: "networkidle" });
  await shot(page, "07c-science-physics-notes");
  await axe(page, "science-physics-notes");

  await page.goto(`${BASE}/app/practice`, { waitUntil: "networkidle" });
  await shot(page, "08-practice");
  await axe(page, "practice");

  await page.goto(`${BASE}/app/practice/run?chapter=10-real-numbers`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /i solved it/i }).waitFor({ timeout: 20000 });
  await shot(page, "09-practice-question", false);
  const hint = page.getByRole("button", { name: /hint/i });
  if (await hint.count()) {
    await hint.first().click();
    await page.waitForTimeout(400);
  }
  const reveal = page.getByRole("button", { name: /show worked solution/i });
  if (await reveal.count()) {
    await reveal.first().click();
    await page.waitForTimeout(600);
    await shot(page, "10-practice-solution", false);
    await axe(page, "practice-solution");
  }

  await page.goto(`${BASE}/app/practice?subject=biology`, { waitUntil: "networkidle" });
  await shot(page, "10b-biology-practice", false);

  await page.goto(`${BASE}/app/practice/run?chapter=10-heredity`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /check answer/i }).waitFor({ timeout: 20000 });
  await page.getByRole("group", { name: /answer options/i }).getByRole("button").first().click();
  await page.getByRole("button", { name: /check answer/i }).click();
  await page.waitForTimeout(600);
  await shot(page, "10c-biology-feedback", false);
  await axe(page, "biology-feedback");

  await page.goto(`${BASE}/app/practice/paper`, { waitUntil: "networkidle" });
  await shot(page, "11-paper-catalog");
  await axe(page, "paper-catalog");

  const startPaper = page.getByRole("link", { name: /start timed paper/i }).first();
  if (await startPaper.count()) {
    await startPaper.click();
    await page.waitForSelector("text=Reading time", { timeout: 20000 });
    const mathsCover = await page.locator("article").first().innerText();
    if (!mathsCover.includes("MATHEMATICS") || !mathsCover.includes("Code No. 041")) {
      throw new Error("Maths paper cover lost MATHEMATICS / Code No. 041");
    }
    await shot(page, "12-paper-reading", false);
    await axe(page, "paper-reading");
  }

  // Kepler Master Paper keeps the timed envelope but swaps in ten grand problems.
  await page.goto(`${BASE}/app/practice/paper`, { waitUntil: "networkidle" });
  const masterPaper = page.locator('a[href="/app/practice/paper/10-kepler-master"]');
  if (await masterPaper.count()) {
    await masterPaper.first().click();
    await page.waitForSelector("text=Reading time", { timeout: 20000 });
    await shot(page, "12b-master-reading", false);
    await axe(page, "master-reading");
  }

  // Science paper: same timed envelope, 39-question three-subject blueprint.
  await page.goto(`${BASE}/app/practice/paper/10-science-1`, { waitUntil: "networkidle" });
  await page.waitForSelector("text=Reading time", { timeout: 20000 });
  const scienceCover = await page.locator("article").first().innerText();
  if (!scienceCover.includes("SCIENCE") || !scienceCover.includes("Code No. 086")) {
    throw new Error("Science paper cover lost SCIENCE / Code No. 086");
  }
  await shot(page, "12c-science-paper-reading", false);
  await axe(page, "science-paper-reading");

  await page.goto(`${BASE}/app/progress`, { waitUntil: "networkidle" });
  await shot(page, "13-progress");
  await axe(page, "progress");

  await page.goto(`${BASE}/app/account`, { waitUntil: "networkidle" });
  await shot(page, "13b-account");
  await axe(page, "account");

  // Accessibility preferences: high contrast + dyslexia + large text.
  await page.goto(`${BASE}/app`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /reading and access/i }).click();
  await page.waitForTimeout(300);
  await shot(page, "14-access-panel", false);
  await page.getByRole("switch", { name: /high contrast/i }).click();
  await page.getByRole("switch", { name: /dyslexia/i }).click();
  await page.keyboard.press("Escape");
  await shot(page, "15-high-contrast-dyslexia");

  // Reset accessibility preferences so later shots use the default theme.
  await page.getByRole("button", { name: /reading and access/i }).click();
  await page.waitForTimeout(300);
  await page.getByRole("switch", { name: /high contrast/i }).click();
  await page.getByRole("switch", { name: /dyslexia/i }).click();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  // Pip dock
  await page.goto(`${BASE}/app/practice`, { waitUntil: "networkidle" });
  const pip = page.getByRole("button", { name: /open pip study companion/i });
  if (await pip.count()) {
    await pip.click();
    await page.waitForTimeout(400);
    await shot(page, "16-pip-dock", false);
  }

  await context.close();
}

// Mobile
{
  const { context, page } = await newPage({ width: 390, height: 844 });
  await page.goto(`${BASE}/app`, { waitUntil: "networkidle" });
  await shot(page, "17-mobile-today", false);
  await page.goto(`${BASE}/app/practice/run?chapter=10-real-numbers`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /i solved it/i }).waitFor({ timeout: 20000 });
  await shot(page, "18-mobile-practice", false);
  await context.close();
}

await browser.close();

// Remove the throwaway visual account and its data.
{
  const removed = await api("/api/account/delete", {
    password,
    confirmation: "DELETE",
  });
  console.log(removed.ok ? "visual test account removed" : "visual test account could not be removed");
}

console.log(`\nScreenshots in ${OUT}`);
if (errors.length) {
  console.log("\nIssues:");
  for (const error of errors) console.log(`  - ${error}`);
  process.exit(1);
}
console.log("No console errors, overflow or serious a11y violations.\n");
