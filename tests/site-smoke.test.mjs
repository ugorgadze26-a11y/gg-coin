import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const [html, app, i18n] = await Promise.all([
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../app.js", import.meta.url), "utf8"),
  readFile(new URL("../i18n.js", import.meta.url), "utf8")
]);

test("browser scripts parse without syntax errors", () => {
  assert.doesNotThrow(() => new vm.Script(app));
  assert.doesNotThrow(() => new vm.Script(i18n));
});

test("wallet demo exposes the internal asset transfer controls", () => {
  for (const id of ["internalTransferForm", "moveFrom", "moveTo", "moveAmount", "internalTransferMessage"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(app, /\$\("internalTransferForm"\)\.addEventListener\("submit"/);
  assert.match(app, /kind: "internal"/);
});

test("external and internal demo amounts reject more than two decimals", () => {
  const patterns = [...app.matchAll(/!\/(.*?)\/\.test\(rawValue\)/g)];
  assert.equal(patterns.length, 2, "both transfer forms must use the same strict decimal validation");
  const amountPattern = new RegExp(patterns[0][1]);
  for (const value of ["1", "0.01", "1250", "9.99"]) assert.equal(amountPattern.test(value), true, value);
  for (const value of ["", "-1", "1.234", "1e2", "abc"]) assert.equal(amountPattern.test(value), false, value);
  assert.match(app, /amount <= 0/);
});

test("the demo remains explicitly local and non-monetary", () => {
  assert.match(html, /DEMO ONLY|LOCAL BROWSER DATA/);
  assert.match(html, /Demo balances are fictional/);
  assert.match(app, /localStorage/);
  assert.doesNotMatch(app, /fetch\s*\(|WebSocket|window\.ethereum/);
});

test("English, Georgian and Russian internal-transfer labels exist", () => {
  for (const phrase of ["Move between demo assets", "დემო აქტივებს შორის გადატანა", "Перевод между демо-активами"]) {
    assert.ok(i18n.includes(phrase), phrase);
  }
});
