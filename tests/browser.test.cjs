const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

function startServer() {
  const server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const requested = pathname === "/" ? "index.html" : pathname.slice(1);
    const file = path.resolve(root, requested);
    if (!file.startsWith(root + path.sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    fs.readFile(file, (error, content) => {
      if (error) {
        response.writeHead(404).end("Not found");
        return;
      }
      response.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
      response.end(content);
    });
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => {
    resolve({ server, url: "http://127.0.0.1:" + server.address().port });
  }));
}

test("real browser: language switching, demo transfer, persistence and mobile layout", async (t) => {
  const { server, url } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  try {
    await page.goto(url, { waitUntil: "networkidle" });
    assert.match(await page.title(), /GG Coin/);
    assert.match(await page.locator(".hero h1").innerText(), /Digital value/);

    await page.locator("#languageSelect").selectOption("ka");
    assert.equal(await page.locator("html").getAttribute("lang"), "ka");
    assert.match(await page.locator(".hero h1").innerText(), /ციფრული ღირებულება/);

    await page.locator("#displayName").fill("Ucha");
    await page.locator("#profileForm button").click();
    await page.locator("#walletPanel").waitFor({ state: "visible" });
    assert.match(await page.locator("#profileGreeting").innerText(), /Ucha/);

    await page.locator("#recipient").fill("Demo shop");
    await page.locator("#amount").fill("10.25");
    await page.locator("#transferForm button").click();
    assert.equal(Number((await page.locator("#payBalance").innerText()).replace(",", ".")), 489.75);
    assert.equal(await page.locator("#historyList li").count(), 1);

    await page.reload({ waitUntil: "networkidle" });
    await page.locator("#walletPanel").waitFor({ state: "visible" });
    assert.match(await page.locator("#profileGreeting").innerText(), /Ucha/);
    assert.equal(Number((await page.locator("#payBalance").innerText()).replace(",", ".")), 489.75);

    await page.locator("#languageSelect").selectOption("ru");
    assert.equal(await page.locator("html").getAttribute("lang"), "ru");
    assert.match(await page.locator("#resetDemo").innerText(), /Сбросить демо/);

    await page.setViewportSize({ width: 390, height: 844 });
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    assert.equal(hasHorizontalOverflow, false, "mobile layout should not overflow horizontally");
    assert.deepEqual(pageErrors, []);
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});
