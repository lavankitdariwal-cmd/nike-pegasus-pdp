// Checks the running page against speed-budget.json under the Slow 4G mobile profile
// (lighthouse.config.json). Fails (exit 1) when the performance score is under the budget,
// the size grid moves, a size button is smaller than the budget, or a watched element is missing.
//
// Usage: node scripts/check-speed-budget.mjs [url]   (default http://localhost:3000)

import { readFileSync } from "node:fs";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import puppeteer from "puppeteer-core";

const url = process.argv[2] || "http://localhost:3000";
const budget = JSON.parse(readFileSync("speed-budget.json", "utf8"));
const config = JSON.parse(readFileSync("lighthouse.config.json", "utf8"));
const t = config.settings.throttling;
const screen = config.settings.screenEmulation;

const failures = [];
const fail = (msg) => failures.push(msg);

// 1. The budget file must have exactly the three keys, and never be looser than required.
const required = { performance_score_min: 90, size_grid_shift_px_max: 0, size_button_min_px: 44 };
for (const key of Object.keys(required)) {
  if (!(key in budget)) fail(`speed-budget.json is missing "${key}"`);
}
for (const key of Object.keys(budget)) {
  if (!(key in required)) fail(`speed-budget.json has an unknown key "${key}"`);
}
if (budget.performance_score_min < required.performance_score_min) fail("performance_score_min is looser than 90");
if (budget.size_grid_shift_px_max !== 0) fail("size_grid_shift_px_max must be 0");
if (budget.size_button_min_px < required.size_button_min_px) fail("size_button_min_px is looser than 44");

const chrome = await chromeLauncher.launch({
  chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
});

const results = {};
try {
  // 2. Lighthouse performance score (mobile, Slow 4G, 4x CPU: from lighthouse.config.json).
  const lh = await lighthouse(url, { port: chrome.port, output: "json", logLevel: "error" }, config);
  results.score = Math.round(lh.lhr.categories.performance.score * 100);
  results.cls = lh.lhr.audits["cumulative-layout-shift"].numericValue;
  if (results.score < budget.performance_score_min) {
    fail(`Performance score ${results.score} is under the budget of ${budget.performance_score_min}`);
  }

  // 3. Size grid movement and button sizes, in a real throttled phone-sized page.
  const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${chrome.port}` });
  const page = await browser.newPage();
  await page.setViewport({
    width: screen.width,
    height: screen.height,
    deviceScaleFactor: screen.deviceScaleFactor,
    isMobile: screen.mobile,
    hasTouch: true,
  });
  const cdp = await page.createCDPSession();
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: t.requestLatencyMs,
    downloadThroughput: (t.downloadThroughputKbps * 1000) / 8,
    uploadThroughput: (t.uploadThroughputKbps * 1000) / 8,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: t.cpuSlowdownMultiplier });

  // Record the size grid's top edge on every frame from first paint onwards.
  await page.evaluateOnNewDocument(() => {
    window.__gridTops = [];
    const tick = () => {
      const painted = performance.getEntriesByName("first-paint").length > 0;
      const grid = document.querySelector('[data-testid="size-grid"]');
      if (painted && grid) {
        const y = grid.getBoundingClientRect().top + window.scrollY;
        const last = window.__gridTops[window.__gridTops.length - 1];
        if (last === undefined || Math.abs(last - y) > 0.01) window.__gridTops.push(y);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  await page.goto(url, { waitUntil: "networkidle0", timeout: 120000 });
  // The skeleton is replaced by the real page once images and fonts have loaded.
  await page.waitForSelector('[data-testid="size-button"]', { timeout: 120000 });
  await new Promise((r) => setTimeout(r, 1500));

  const data = await page.evaluate(() => {
    const ids = ["size-grid", "size-button", "size-button-sold-out", "main-photo", "price"];
    const found = Object.fromEntries(ids.map((id) => [id, document.querySelectorAll(`[data-testid="${id}"]`).length]));
    const sizes = [...document.querySelectorAll('[data-testid="size-button"], [data-testid="size-button-sold-out"]')]
      .map((e) => {
        const r = e.getBoundingClientRect();
        return Math.min(r.width, r.height);
      });
    return { found, minButton: Math.min(...sizes), tops: window.__gridTops };
  });

  results.found = data.found;
  results.minButton = Math.round(data.minButton * 100) / 100;
  results.gridShift = Math.round(data.tops.slice(1).reduce((sum, y, i) => sum + Math.abs(y - data.tops[i]), 0) * 100) / 100;

  for (const [id, n] of Object.entries(data.found)) {
    if (n === 0) fail(`Watched element [data-testid="${id}"] was not found`);
  }
  if (results.gridShift > budget.size_grid_shift_px_max) {
    fail(`Size grid moved ${results.gridShift} px (budget ${budget.size_grid_shift_px_max} px). Tops seen: ${data.tops.join(", ")}`);
  }
  if (results.minButton < budget.size_button_min_px) {
    fail(`Smallest size button is ${results.minButton} px (budget ${budget.size_button_min_px} px)`);
  }
  await browser.disconnect();
} finally {
  await chrome.kill();
}

console.log("Speed budget check");
console.table({
  "performance score": { result: results.score, budget: `>= ${budget.performance_score_min}` },
  "size grid shift (px)": { result: results.gridShift, budget: `<= ${budget.size_grid_shift_px_max}` },
  "smallest size button (px)": { result: results.minButton, budget: `>= ${budget.size_button_min_px}` },
});
console.log("Layout shift (Lighthouse CLS):", results.cls);
console.log("Watched elements found:", JSON.stringify(results.found));

if (failures.length) {
  console.error("\nFAILED:\n- " + failures.join("\n- "));
  process.exit(1);
}
console.log("\nPASSED");
