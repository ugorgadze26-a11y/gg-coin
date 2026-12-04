const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("i18n.js", "utf8");

function makeElement() {
  const listeners = {};
  return {
    innerHTML: "",
    textContent: "",
    value: "",
    placeholder: "",
    attributes: {},
    listeners,
    addEventListener(type, callback) { listeners[type] = callback; },
    setAttribute(name, value) { this.attributes[name] = value; },
    fire(type) { listeners[type]?.(); }
  };
}

function createPage() {
  const bySelector = new Map();
  const byId = new Map();
  const eyebrow = Array.from({ length: 5 }, makeElement);
  const selector = makeElement();
  byId.set("languageSelect", selector);
  byId.set("displayName", makeElement());
  byId.set("recipient", makeElement());
  byId.set("resetDemo", makeElement());
  const events = [];
  const storage = new Map();
  const document = {
    documentElement: { lang: "en" },
    querySelector(query) {
      if (!bySelector.has(query)) bySelector.set(query, makeElement());
      return bySelector.get(query);
    },
    querySelectorAll(query) { return query === ".eyebrow" ? eyebrow : []; },
    getElementById(id) { return byId.get(id) || null; },
    dispatchEvent(event) { events.push(event); }
  };
  class CustomEvent {
    constructor(type, options) { this.type = type; this.detail = options.detail; }
  }
  const localStorage = {
    getItem(key) { return storage.get(key) ?? null; },
    setItem(key, value) { storage.set(key, value); }
  };
  const window = {};
  vm.runInNewContext(source, { document, window, localStorage, CustomEvent });
  return { bySelector, byId, eyebrow, selector, events, window, document };
}

test("loads and switches between English, Georgian and Russian", () => {
  const page = createPage();
  assert.equal(page.document.documentElement.lang, "en");
  assert.match(page.bySelector.get(".hero h1").innerHTML, /Digital value/);

  page.selector.value = "ka";
  page.selector.fire("change");
  assert.equal(page.document.documentElement.lang, "ka");
  assert.match(page.bySelector.get(".hero h1").innerHTML, /ციფრული ღირებულება/);
  assert.equal(page.window.GG_I18N.t("demoProfile", { name: "Ucha" }), "Ucha — დემო პროფილი");
  assert.equal(page.bySelector.get(".wallet-label").innerHTML, "საილუსტრაციო ჯამური ბალანსი");

  page.selector.value = "ru";
  page.selector.fire("change");
  assert.equal(page.document.documentElement.lang, "ru");
  assert.match(page.bySelector.get(".hero h1").innerHTML, /Цифровая ценность/);
  assert.equal(page.window.GG_I18N.t("demoProfile", { name: "Ucha" }), "Демо-профиль: Ucha");
  assert.equal(page.events.length, 2);
});
