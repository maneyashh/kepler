import { chromium } from "playwright-core";

const BASE = "http://localhost:3000";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

await fetch(`${BASE}/api/demo/reset`, { method: "POST" });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const results = {};

function scrollState(page) {
  return page.evaluate(() => document.documentElement.style.overflow);
}

async function trapTest(page, selector, label) {
  const inside = [];
  for (let i = 0; i < 25; i += 1) {
    await page.keyboard.press("Tab");
    const state = await page.evaluate((sel) => {
      const container = document.querySelector(sel);
      const active = document.activeElement;
      return {
        inside: Boolean(container && active && container.contains(active)),
        tag: active?.tagName?.toLowerCase() ?? null,
        name:
          active?.getAttribute("aria-label") ??
          active?.textContent?.trim().replace(/\s+/g, " ").slice(0, 40) ??
          null,
      };
    }, selector);
    inside.push(state);
  }
  results[label] = {
    allInside: inside.every((item) => item.inside),
    escaped: inside.filter((item) => !item.inside),
  };
}

async function focusName(page) {
  return page.evaluate(() => {
    const active = document.activeElement;
    return {
      tag: active?.tagName?.toLowerCase() ?? null,
      text: active?.textContent?.trim().replace(/\s+/g, " ").slice(0, 50) ?? null,
      label: active?.getAttribute("aria-label") ?? null,
    };
  });
}

{
  const page = await context.newPage();
  await page.goto(`${BASE}/student`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const trigger = page.getByRole("button", { name: "Check in" }).first();
  await trigger.click();
  await page.waitForTimeout(500);
  results.checkInScrollLock = await scrollState(page);
  await trapTest(page, '[role="dialog"][aria-label="Today\'s check-in"]', "checkInTrap");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  results.checkInScrollAfter = await scrollState(page);
  results.checkInRestore = await focusName(page);
  await page.close();
}

{
  const page = await context.newPage();
  await page.goto(`${BASE}/student`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: /accessibility/i }).click();
  await page.waitForTimeout(500);
  results.panelScrollLock = await scrollState(page);
  await trapTest(
    page,
    '[aria-label="Accessibility and learning preferences"]',
    "panelTrap",
  );
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  results.panelScrollAfter = await scrollState(page);
  results.panelRestore = await focusName(page);
  await page.close();
}

{
  const page = await context.newPage();
  await page.goto(`${BASE}/teacher`, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);
  const row = page.getByRole("button", { name: /Maya Chen/ }).first();
  await row.click();
  await page.waitForTimeout(500);
  results.drawerScrollLock = await scrollState(page);
  await trapTest(
    page,
    '[role="dialog"][aria-label*="learning detail"]',
    "drawerTrap",
  );
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  results.drawerScrollAfter = await scrollState(page);
  results.drawerRestore = await focusName(page);
  await page.close();
}

await browser.close();
await fetch(`${BASE}/api/demo/reset`, { method: "POST" });
console.log(JSON.stringify(results, null, 2));
