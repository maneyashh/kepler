import { chromium } from "playwright-core";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BASE = "http://localhost:3000";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const AXE = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const OUT = `${process.env.LOCALAPPDATA}\\Temp\\opencode\\kepler-contrast`;
mkdirSync(OUT, { recursive: true });

const settings = {
  dyslexiaFont: false,
  readAloud: false,
  highContrast: true,
  reduceMotion: false,
  lowBandwidth: false,
  largeText: false,
  language: "en",
};

await fetch(`${BASE}/api/demo/reset`, { method: "POST" });
await fetch(`${BASE}/api/settings`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ studentId: "maya-chen", settings }),
});

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const report = {};

for (const [name, route] of [
  ["student", "/student"],
  ["map", "/student/map"],
  ["teacher", "/teacher"],
]) {
  const page = await context.newPage();
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.addScriptTag({ content: AXE });
  const results = await page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    return await axe.run(document, { resultTypes: ["violations"] });
  });
  report[name] = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    count: violation.nodes.length,
    help: violation.help,
    nodes: violation.nodes.slice(0, 4).map((node) => ({
      target: node.target,
      summary: node.failureSummary,
      html: node.html.slice(0, 160),
    })),
  }));
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  await page.close();
}

await browser.close();
await fetch(`${BASE}/api/demo/reset`, { method: "POST" });

writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2));
for (const [name, violations] of Object.entries(report)) {
  console.log(`\n## ${name}: ${violations.length} rules`);
  for (const violation of violations) {
    console.log(`- [${violation.impact}] ${violation.id} ×${violation.count}: ${violation.help}`);
  }
}
console.log(`\nScreenshots: ${OUT}`);
