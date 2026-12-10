import { chromium } from "playwright-core";

const BASE = "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

await page.goto(`${BASE}/student`, { waitUntil: "networkidle" });
await page.waitForTimeout(600);

const sizes = async () =>
  page.evaluate(() => {
    const pick = (selector) => {
      const el = document.querySelector(selector);
      return el ? getComputedStyle(el).fontSize : null;
    };
    return {
      h1: pick("h1"),
      missionTitle: pick(".kid-card h3, .panel h3"),
      paragraph: pick("p"),
      body: getComputedStyle(document.body).fontSize,
    };
  });

const before = await sizes();
await page.getByRole("button", { name: /accessibility/i }).click();
await page.waitForTimeout(400);
await page.getByRole("switch", { name: /Larger text/ }).click();
await page.waitForTimeout(500);
const afterLarge = await sizes();

const contrastBefore = await page.evaluate(() => {
  const card = document.querySelector(".panel");
  return {
    bodyBg: getComputedStyle(document.body).backgroundColor,
    panelBorder: card ? getComputedStyle(card).borderColor : null,
    inkVar: getComputedStyle(document.documentElement).getPropertyValue("--ink").trim(),
    headingColor: getComputedStyle(document.querySelector("h1")).color,
  };
});

await page.getByRole("switch", { name: /High contrast/ }).click();
await page.waitForTimeout(500);
const contrastAfter = await page.evaluate(() => {
  const card = document.querySelector(".panel");
  return {
    bodyBg: getComputedStyle(document.body).backgroundColor,
    panelBorder: card ? getComputedStyle(card).borderColor : null,
    inkVar: getComputedStyle(document.documentElement).getPropertyValue("--ink").trim(),
    headingColor: getComputedStyle(document.querySelector("h1")).color,
  };
});

const mapA11y = await page.evaluate(() => {
  const canvas = document.querySelector("canvas");
  return canvas
    ? {
        role: canvas.getAttribute("role"),
        label: canvas.getAttribute("aria-label"),
        tabIndex: canvas.getAttribute("tabindex"),
      }
    : null;
});

const notFound = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const response = await notFound.goto(`${BASE}/student/session/does-not-exist`, {
  waitUntil: "domcontentloaded",
});
const notFoundInfo = {
  status: response?.status(),
  title: await notFound.title(),
  text: (await notFound.locator("body").innerText()).replace(/\s+/g, " ").slice(0, 120),
};

console.log(JSON.stringify({ before, afterLarge, contrastBefore, contrastAfter, mapA11y, notFoundInfo }, null, 2));
await browser.close();
