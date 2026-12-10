import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const OUT = process.env.OUT ?? `${process.env.LOCALAPPDATA}\\Temp\\opencode\\kepler-shots3`;
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

mkdirSync(OUT, { recursive: true });

const routes = [
  ["home", "/"],
  ["student", "/student"],
  ["map", "/student/map"],
  ["insights", "/student/insights"],
  ["teacher", "/teacher"],
  ["method", "/method"],
];

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const problems = [];

async function shoot(page, name, fullPage = true) {
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage });
}

async function visit(context, route, name, fullPage = true) {
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  const response = await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  if (overflow.scrollWidth > overflow.innerWidth + 1) {
    problems.push(`${name}: horizontal overflow ${overflow.scrollWidth} > ${overflow.innerWidth}`);
  }
  if (!response || response.status() !== 200) {
    problems.push(`${name}: status ${response?.status()}`);
  }
  if (errors.length) problems.push(`${name}: ${errors.join(" | ")}`);
  await shoot(page, name, fullPage);
  await page.close();
}

const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
for (const [name, route] of routes) await visit(desktop, route, `${name}-desktop`);

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
for (const [name, route] of routes) await visit(mobile, route, `${name}-mobile`);

// Session view
const sessionResponse = await fetch(`${BASE}/api/session/start-concept`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ studentId: "maya-chen", conceptId: "comparing-fractions" }),
});
const sessionData = await sessionResponse.json();
if (sessionData.ok && sessionData.session) {
  await visit(desktop, `/student/session/${sessionData.session.id}`, "session-desktop", false);
  await visit(mobile, `/student/session/${sessionData.session.id}`, "session-mobile", false);
} else {
  problems.push(`session start failed: ${JSON.stringify(sessionData)}`);
}

// Accessibility panel
const panelPage = await desktop.newPage();
await panelPage.goto(`${BASE}/student`, { waitUntil: "networkidle" });
await panelPage.getByRole("button", { name: /access/i }).first().click();
await panelPage.waitForTimeout(500);
await shoot(panelPage, "access-panel-desktop", false);
await panelPage.close();

// Check-in dialog
const checkinPage = await desktop.newPage();
await checkinPage.goto(`${BASE}/student?checkin=1`, { waitUntil: "networkidle" });
await checkinPage.waitForTimeout(500);
await shoot(checkinPage, "checkin-desktop", false);
await checkinPage.close();

await browser.close();
console.log(problems.length ? problems.join("\n") : "No problems detected.");
