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

const signup = await fetch(`${BASE}/api/auth/signup`, {
  method: "POST",
  headers: { "content-type": "application/json" },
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

const onboarding = await fetch(`${BASE}/api/onboarding`, {
  method: "POST",
  headers: { "content-type": "application/json", cookie: rawCookie },
  body: JSON.stringify({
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
  }),
});
if (!onboarding.ok) {
  console.error("onboarding failed", await onboarding.text());
  process.exit(1);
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
  await shot(page, "03-dashboard");
  await axe(page, "dashboard");

  await page.goto(`${BASE}/app/chapters`, { waitUntil: "networkidle" });
  await shot(page, "04-chapters");

  await page.goto(`${BASE}/app/learn/10-real-hcf`, { waitUntil: "networkidle" });
  await shot(page, "05-learn-intro");

  // Expand the worked example, then start practice.
  for (let i = 0; i < 4; i += 1) {
    const next = page.getByRole("button", { name: /show next step/i });
    if (await next.count()) await next.click();
  }
  await page.getByRole("button", { name: /start practice/i }).click();
  await page.waitForSelector("input#answer", { timeout: 15000 });
  await shot(page, "06-question", false);
  await page.getByRole("button", { name: /need a hint/i }).click();
  await shot(page, "07-hint", false);
  await page.fill("input#answer", "6");
  await page.getByRole("button", { name: /^check/i }).click();
  await page.waitForTimeout(900);
  await shot(page, "08-feedback", false);
  await axe(page, "question-feedback");

  await page.goto(`${BASE}/app/review`, { waitUntil: "networkidle" });
  await shot(page, "09-review");

  await page.goto(`${BASE}/app/progress`, { waitUntil: "networkidle" });
  await shot(page, "10-progress");

  // Diagnostic: auto-starts, one item per concept, then ranks the gaps.
  await page.goto(`${BASE}/app/diagnose/10-trigonometry`, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await shot(page, "15-diagnose-question", false);
  await axe(page, "diagnostic");
  for (let i = 0; i < 2; i += 1) {
    const input = page.locator("input#answer");
    if (await input.count()) {
      await input.fill("0");
      await page.getByRole("button", { name: /^check/i }).click();
    } else {
      await page.locator("button.group").first().click();
    }
    await page.waitForTimeout(800);
    const advance = page.getByRole("button", { name: /next question|finish session/i });
    if (await advance.count()) {
      await advance.click();
      await page.waitForTimeout(500);
    }
  }
  await shot(page, "16-diagnose-done");

  // Accessibility preferences: high contrast + dyslexia + large text.
  await page.goto(`${BASE}/app`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /reading and access/i }).click();
  await page.waitForTimeout(300);
  await shot(page, "11-access-panel", false);
  await page.getByRole("switch", { name: /high contrast/i }).click();
  await page.getByRole("switch", { name: /dyslexia/i }).click();
  await page.keyboard.press("Escape");
  await shot(page, "12-high-contrast-dyslexia");

  await context.close();
}

// Mobile
{
  const { context, page } = await newPage({ width: 390, height: 844 });
  await page.goto(`${BASE}/app`, { waitUntil: "networkidle" });
  await shot(page, "13-mobile-dashboard");
  await page.goto(`${BASE}/app/learn/10-quad-formula`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /start practice/i }).click();
  await page.waitForSelector("input#answer", { timeout: 15000 });
  await shot(page, "14-mobile-question", false);
  await context.close();
}

await browser.close();

console.log(`\nScreenshots in ${OUT}`);
if (errors.length) {
  console.log("\nIssues:");
  for (const error of errors) console.log(`  - ${error}`);
  process.exit(1);
}
console.log("No console errors, overflow or serious a11y violations.\n");
