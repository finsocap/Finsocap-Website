import { chromium } from "playwright-core";
import { readFile, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { inventory, origin } from "../build/server/entry-server.js";
import { once } from "node:events";
process.env.PORT = "0";
const localServer = process.env.BASE_URL ? null : (await import("../server/local.mjs")).server;
if (localServer && !localServer.listening) await once(localServer, "listening");
const local = process.env.BASE_URL || "http://127.0.0.1:" + localServer.address().port;
const partner = "https://partners.finsocap.com";
const partnerDir = process.env.PARTNER_BUILD || "../Finsocap Partner Web/build/client";
const output = { lab: [], errors: [], checks: 0, baseline: [] };
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const source = await (await fetch(local + "/services")).text();
  const list = JSON.parse(source.match(/id="catalogue" type="application\/json">(.*?)<\/script>/s)[1]);
  const routes = [...inventory(list).values()];
  const cases = [
    ...routes.map((p) => ({ path: p.path, url: local + p.path, canonical: origin + p.path, title: p.title })),
    ...["/login", "/register"].map((path) => ({ path, url: partner + path, canonical: partner + path })),
  ];
  const focus = new Set([
    "/",
    "/contact",
    "/about",
    "/services",
    "/login",
    "/register",
    list[0].categoryPath,
    ...list.filter((s) => ["78", "112", "141", "161"].includes(s.id)).map((s) => s.path),
  ]);
  for (const width of [390, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 880 }, reducedMotion: "reduce" });
    await ctx.route("**/*", async (r) => {
      const u = new URL(r.request().url());
      if (u.origin === partner) {
        const path = ["/login", "/register"].includes(u.pathname) ? u.pathname + ".html" : u.pathname;
        if (path === "/") return r.fulfill({ path: partnerDir + "/index.html" });
        return r.fulfill({ path: partnerDir + path });
      }
      if (u.origin === local) return r.continue();
      return r.fulfill({ json: { data: [] } });
    });
    await ctx.addInitScript(() => {
      window.lab = { lcp: 0, cls: 0 };
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) {
          window.lab.lcp = e.startTime;
          window.lab.element = e.element?.tagName;
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) if (!e.hadRecentInput) window.lab.cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(7000);
    page.on("pageerror", (e) => output.errors.push([width, page.url(), e.message.slice(0, 225)]));
    page.on("console", (m) => {
      if (m.type() === "error") output.errors.push([width, page.url(), m.text().slice(0, 200)]);
    });
    for (const c of cases) {
      if (process.env.SMOKE && !focus.has(c.path)) continue;
      const res = await page.goto(c.url, { waitUntil: "load" });
      await page.waitForFunction(() =>
        Array.from(document.getElementById("root") ? Object.keys(document.getElementById("root")) : []).some(
          (k) => k.startsWith("__reactContainer"),
        ),
      );
      await page.waitForTimeout(focus.has(c.path) ? 950 : 55);
      if (["/", list[0].path].includes(c.path))
        await page.screenshot({ path: "build/" + (c.path === "/" ? "home" : "service") + width + ".png" });
      const check = await page.evaluate(() => ({
        title: document.title,
        h1: document.querySelectorAll("h1").length,
        canonical: document.querySelector("link[rel=canonical]")?.href,
        heads: document.querySelectorAll("title").length,
        width: document.documentElement.scrollWidth,
        lab: window.lab,
        ttfb: performance.getEntriesByType("navigation")[0].responseStart,
        images: [...document.images].filter((i) => i.complete && !i.naturalWidth).length,
      }));
      if (
        res.status() !== 200 ||
        check.width > width + 1 ||
        check.h1 !== 1 ||
        check.canonical !== c.canonical ||
        check.heads !== 1 ||
        (c.title && c.title !== check.title) ||
        check.images
      )
        output.errors.push([width, c.path, check]);
      if (focus.has(c.path))
        output.lab.push({ width, path: c.path, ...check.lab, ttfb: Math.round(check.ttfb) });
      output.checks++;
    }
    await page.goto(local + "/services");
    await page.getByLabel("Search the service catalogue").fill(list[0].name);
    await page.getByRole("link", { name: "Details for " + list[0].name, exact: true }).click();
    await page.waitForSelector("#field-fullName");
    assert.equal(await page.title(), routes.find((p) => p.path === list[0].path).title);
    let submissions = [];
    await page.route("**/api/contact", async (r) => {
      submissions.push(r.request().postDataJSON());
      return r.fulfill({
        json: submissions.length === 1 ? { ok: false, error: "Test error" } : { ok: true },
      });
    });
    for (const [k, v] of Object.entries({
      fullName: "Test User",
      email: "test@example.invalid",
      mobile: "1234567890",
      city: "Test",
    }))
      await page.fill("#field-" + k, v);
    await page.locator("#request input[type=checkbox]").check();
    await page.locator("#request button[type=submit]").click();
    await page.getByText(/valid 10-digit/).waitFor();
    assert.equal(submissions.length, 0);
    await page.fill("#field-mobile", "9988776655");
    await page.locator("#request button[type=submit]").click();
    await page.getByText("Test error").waitFor();
    await page.locator("#request button[type=submit]").click();
    await page.getByText("Request Submitted Successfully!").waitFor();
    assert.equal(submissions.length, 2);
    assert.equal(submissions[1].serviceId, list[0].id);
    assert.equal(submissions[1].landing, list[0].path);
    assert(!page.url().includes("9988776655"));
    await page.locator('main a[href="/services"]').first().click();
    await page.waitForSelector('input[aria-label="Search the service catalogue"]');
    await page.reload();
    assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"), origin + "/services");
    await page.goto(local + "/");
    await page.locator("input[aria-label^=Mobile]").fill("test@example.invalid");
    await page.locator("main form button[type=submit]").first().click();
    await page.getByPlaceholder("Email Address *").waitFor();
    assert.equal(await page.getByPlaceholder("Email Address *").inputValue(), "test@example.invalid");
    await page.goto(partner + "/login");
    await page.locator("a[href='/register']").first().click();
    await page.waitForFunction(() => document.title.includes("Become a Finsocap Partner"));
    // The protected shell starts empty. A visitor without a session must reach login.
    await page.goto(partner+"/")
    await page.waitForURL(partner+"/login")
    await ctx.close();
  }
  const nojs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await nojs.newPage();
  for (const c of cases.filter((c) => c.url.startsWith(local) && focus.has(c.path))) {
    await page.goto(c.url);
    assert(await page.locator("h1").isVisible());
    assert((await page.locator("main a").count()) || c.path === "/about");
  }
  if (process.env.LIVE_AUDIT) {
    const live = await browser.newPage();
    await live.route("**/*", (r) =>
      ["www.finsocap.com", "partners.finsocap.com", "finsocap.cloud"].includes(
        new URL(r.request().url()).hostname,
      )
        ? r.continue()
        : r.abort(),
    );
    for (const url of [
      origin + "/",
      origin + "/services",
      origin + list[0].path,
      origin + "/insurance/life",
      partner + "/login",
      partner + "/register",
    ]) {
      try {
        const r = await live.goto(url, { timeout: 17000 });
        await live.waitForTimeout(2200);
        output.baseline.push([
          url,
          r.status(),
          (await r.text()).includes('<div id="root"></div>'),
          await live.title(),
          await live.locator("h1").allTextContents(),
        ]);
      } catch (e) {
        output.baseline.push([url, e.message.slice(0, 110)]);
      }
    }
  }
} finally {
  await browser.close();
  localServer?.close();
  await writeFile("build/browser.json", JSON.stringify(output, null, 2));
  console.log(output.checks, "checks", output.errors.length, "errors", output.errors.slice(0, 4));
}
assert.equal(output.errors.length, 0);
