import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors: string[] = [];
page.on("pageerror", (e) => errors.push(String(e).slice(0, 150)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 150)); });

let failures = 0;
const assert = (name: string, cond: boolean, extra = "") => {
  console.log(`${cond ? "PASS" : "FAIL"} - ${name}${extra ? ` (${extra})` : ""}`);
  if (!cond) failures++;
};

await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(3500);

// Hero
assert("hero headline", (await page.getByText("Learn to fix it.").count()) >= 1);
assert("supporting sentence", (await page.getByText("every bug is a new adventure").count()) >= 1);
assert("ENTER THE PLAYGROUND CTA", (await page.locator('[data-testid="enter-playground"]').count()) === 1);
assert("nav has only 3 elements", (await page.locator("nav a").count()) === 3);
assert("Play Now CTA", (await page.locator('[data-testid="play-now"]').count()) === 1);
assert(
  "no visible 3D canvas (illustration direction)",
  await page.evaluate(
    `(() => Array.from(document.querySelectorAll("canvas")).every(c => c.clientWidth < 50))()`
  )
);

// No gradients in the hero background
const gradient = await page.evaluate(`(() => {
  const els = document.querySelectorAll('section, div, header');
  let count = 0;
  els.forEach(el => {
    const bg = getComputedStyle(el).backgroundImage;
    if (bg && bg.includes("gradient")) count++;
  });
  return count;
})()`);
assert("no gradient backgrounds", gradient === 0, `found ${gradient}`);

// Debug demo: run with broken code
await page.locator("#debug").scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);
assert("run code button", (await page.locator('[data-testid="poster-run-code"]').count()) === 1);
await page.locator('[data-testid="poster-run-code"]').click();
await page.waitForTimeout(800);
const verdict1 = await page.textContent('[data-testid="poster-demo-verdict"]');
assert("broken code -> bug verdict", (verdict1 ?? "").includes("score still 0"), verdict1?.slice(0, 60));
assert("score shows 0", (await page.textContent('[data-testid="poster-demo-score"]'))?.includes("0"));

// Fix the code via Monaco instance
await page.evaluate(`(() => {
  const w = window;
  // The demo exposes monacoRef via onMount like the studio — find any monaco textarea and use keyboard? Use setValue via exposed handle
})()`);
// The landing editor exposes via onMount to monacoRef (not window). Use keyboard on the editor.
await page.locator("#debug .view-line").first().click();
await page.waitForTimeout(400);
await page.keyboard.press("Control+a");
await page.keyboard.type("function collectCoin() {\n    score += 1;\n}", { delay: 25 });
await page.waitForTimeout(800);
const codeRead = await page.evaluate(`(() => (document.querySelector("#debug .view-lines")?.textContent ?? "").replace(/\u00a0/g, " "))()`);
assert("code edited to += 1", codeRead.includes("+= 1"), codeRead.slice(0, 50));

// Run again -> win
await page.locator('[data-testid="poster-run-code"]').click();
await page.waitForTimeout(800);
const verdict2 = await page.textContent('[data-testid="poster-demo-verdict"]');
assert("fixed code -> win verdict", (verdict2 ?? "").includes("you fixed it"), verdict2?.slice(0, 60));
const score2 = await page.textContent('[data-testid="poster-demo-score"]');
assert("score shows 1", (score2 ?? "").includes("1"), score2);

// Section C
await page.locator("#adventure").scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
assert("Wau Adventure heading", (await page.getByText("Wau Adventure", { exact: false }).count()) >= 1);
assert("EXPLORE THE MISSIONS CTA", (await page.locator('[data-testid="explore-missions"]').count()) === 1);
const missionItems = await page.locator("#adventure ol li").count();
assert("5 mission list items", missionItems === 5, `items=${missionItems}`);

// CTA destinations
await page.locator('[data-testid="explore-missions"]').click();
await page.waitForURL("**/games/wau-adventure", { timeout: 10000 }).catch(() => {});
assert("Explore missions -> game page", page.url().includes("/games/wau-adventure"), page.url());
await page.goBack();
await page.waitForTimeout(2000);
await page.locator('[data-testid="play-now"]').click();
await page.waitForURL("**/home", { timeout: 10000 }).catch(() => {});
assert("Play Now -> /home", page.url().endsWith("/home"), page.url());
await page.goBack();
await page.waitForTimeout(2000);
await page.locator('[data-testid="enter-playground"]').scrollIntoViewIfNeeded();
await page.locator('[data-testid="enter-playground"]').click();
await page.waitForURL("**/demo", { timeout: 10000 }).catch(() => {});
assert("Enter playground -> /demo", page.url().endsWith("/demo"), page.url());

// Mobile
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await mobile.waitForTimeout(2500);
const mOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
assert("mobile no horizontal overflow", mOverflow <= 0, `overflow=${mOverflow}px`);
assert("mobile headline present", (await mobile.getByText("Learn to fix it.").count()) >= 1);

assert("no console errors", errors.length === 0, errors.slice(0, 2).join(" | "));

// Screenshots
await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(3000);
await page.screenshot({ path: "poster-hero.png" });
await page.locator("#debug").scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);
await page.screenshot({ path: "poster-debug.png" });
await page.locator("#adventure").scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);
await page.screenshot({ path: "poster-panorama.png" });

await browser.close();
console.log(failures === 0 ? "\nPOSTER LANDING: ALL PASSED" : `\nPOSTER LANDING: ${failures} FAILED`);
process.exit(failures ? 1 : 0);
