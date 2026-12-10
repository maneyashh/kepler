import { chromium } from "playwright-core";

const BASE = "http://localhost:3000";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const settings = {
  dyslexiaFont: true,
  readAloud: false,
  highContrast: false,
  reduceMotion: false,
  lowBandwidth: true,
  largeText: true,
  language: "en",
};

async function setSettings() {
  const response = await fetch(`${BASE}/api/settings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId: "maya-chen", settings }),
  });
  if (!response.ok) throw new Error(`settings failed: ${response.status}`);
}

await fetch(`${BASE}/api/demo/reset`, { method: "POST" });
await setSettings();

const sessionResponse = await fetch(`${BASE}/api/session/start-concept`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ studentId: "maya-chen", conceptId: "comparing-fractions" }),
});
const sessionData = await sessionResponse.json();
const sessionPath = sessionData.ok ? `/student/session/${sessionData.session.id}` : null;

const routes = [
  ["home", "/"],
  ["student", "/student"],
  ["map", "/student/map"],
  ["insights", "/student/insights"],
  ["teacher", "/teacher"],
  ["method", "/method"],
  ...(sessionPath ? [["session", sessionPath]] : []),
];

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const problems = [];

for (const [label, viewport] of [
  ["desktop", { width: 1280, height: 900 }],
  ["small", { width: 320, height: 720 }],
  ["mobile", { width: 390, height: 844 }],
  ["large-mobile", { width: 414, height: 896 }],
]) {
  const context = await browser.newContext({ viewport });
  for (const [name, route] of routes) {
    const page = await context.newPage();
    await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const result = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      bodyWidth: document.body.scrollWidth,
    }));
    if (result.scrollWidth > result.innerWidth + 1) {
      problems.push(
        `${label}/${name}: ${result.scrollWidth} > ${result.innerWidth} (body ${result.bodyWidth})`,
      );
    }
    await page.close();
  }
  await context.close();
}

await browser.close();
await fetch(`${BASE}/api/demo/reset`, { method: "POST" });
console.log(problems.length ? problems.join("\n") : "No horizontal overflow with large text.");
