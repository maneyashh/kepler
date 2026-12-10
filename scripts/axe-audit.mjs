import { chromium } from "playwright-core";
import { readFileSync, writeFileSync } from "node:fs";

const BASE = "http://localhost:3000";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const AXE = readFileSync("node_modules/axe-core/axe.min.js", "utf8");

await fetch(`${BASE}/api/demo/reset`, { method: "POST" });

const sessionResponse = await fetch(`${BASE}/api/session/start-concept`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ studentId: "maya-chen", conceptId: "comparing-fractions" }),
});
const sessionData = await sessionResponse.json();

const routes = [
  ["home", "/"],
  ["student", "/student"],
  ["map", "/student/map"],
  ["insights", "/student/insights"],
  ["teacher", "/teacher"],
  ["method", "/method"],
  ["not-found", "/student/session/does-not-exist"],
  ...(sessionData.ok ? [["session", `/student/session/${sessionData.session.id}`]] : []),
];

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const all = {};

async function scan(page, name, root = "document") {
  await page.addScriptTag({ content: AXE });
  const results = await page.evaluate(async (selector) => {
    const target = selector === "document" ? document : document.querySelector(selector);
    // eslint-disable-next-line no-undef
    return await window.axe.run(target ?? document, {
      resultTypes: ["violations"],
      rules: { "color-contrast": { enabled: true } },
    });
  }, root);
  all[name] = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.slice(0, 6).map((node) => ({
      target: node.target,
      summary: node.failureSummary,
      html: node.html.slice(0, 180),
    })),
    count: violation.nodes.length,
  }));
}

for (const [name, route] of routes) {
  const page = await context.newPage();
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await scan(page, name);
  await page.close();
}

{
  const page = await context.newPage();
  await page.goto(`${BASE}/student`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: /accessibility/i }).click();
  await page.waitForTimeout(500);
  await scan(page, "student-access-panel", '[aria-label="Accessibility and learning preferences"]');
  await page.close();
}

{
  const page = await context.newPage();
  await page.goto(`${BASE}/student`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: "Check in" }).first().click();
  await page.waitForTimeout(500);
  await scan(page, "student-check-in", '[aria-label="Today\u2019s check-in"]');
  await page.close();
}

{
  const page = await context.newPage();
  await page.goto(`${BASE}/teacher`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: /Maya Chen/ }).first().click().catch(() => {});
  await page.waitForTimeout(500);
  const drawer = page.locator('[role="dialog"][aria-label*="learning detail"]').last();
  if (await drawer.isVisible().catch(() => false)) {
    await scan(page, "teacher-student-drawer", '[role="dialog"][aria-label*="learning detail"]');
  }
  await page.close();
}

await browser.close();
await fetch(`${BASE}/api/demo/reset`, { method: "POST" });

const out = `${process.env.LOCALAPPDATA}\\Temp\\opencode\\axe-results.json`;
writeFileSync(out, JSON.stringify(all, null, 2));

for (const [pageName, violations] of Object.entries(all)) {
  const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  console.log(`\n## ${pageName}: ${violations.length} rules (${serious.length} serious/critical)`);
  for (const violation of violations) {
    console.log(`- [${violation.impact}] ${violation.id} ×${violation.count}: ${violation.help}`);
  }
}
console.log(`\nFull report: ${out}`);
