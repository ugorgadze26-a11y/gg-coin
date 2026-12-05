const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("app.js", "utf8");

function element() {
  const listeners = {};
  return {
    value: "",
    textContent: "",
    innerHTML: "",
    hidden: false,
    className: "",
    children: [],
    listeners,
    addEventListener(type, callback) { listeners[type] = callback; },
    fire(type, event = {}) { listeners[type]?.({ preventDefault() {}, target: this, ...event }); },
    replaceChildren() { this.children = []; },
    append(...children) { this.children.push(...children); },
    reset() { this.value = ""; }
  };
}

function createWallet() {
  const ids = [
    "year", "profileForm", "displayName", "authPanel", "walletPanel",
    "authMessage", "profileGreeting", "resetDemo", "transferMessage",
    "mainBalance", "payBalance", "totalBalance", "historyList",
    "transferForm", "assetSelect", "recipient", "amount", "internalTransferForm",
    "moveFrom", "moveTo", "moveAmount", "internalTransferMessage", "clearHistory"
  ];
  const elements = Object.fromEntries(ids.map((id) => [id, element()]));
  elements.assetSelect.value = "pay";
  elements.moveFrom.value = "main";
  elements.moveTo.value = "pay";
  const store = new Map();
  const documentListeners = {};
  const document = {
    documentElement: { lang: "en" },
    getElementById(id) {
      assert.ok(elements[id], "unexpected element id: " + id);
      return elements[id];
    },
    createElement() { return element(); },
    addEventListener(type, callback) { documentListeners[type] = callback; }
  };
  const localStorage = {
    getItem(key) { return store.get(key) ?? null; },
    setItem(key, value) { store.set(key, value); },
    removeItem(key) { store.delete(key); }
  };
  const window = {
    confirm: () => true,
    GG_I18N: { t: (key, vars = {}) => {
      const messages = {
        demoProfile: "Demo profile: {name}",
        resetDemo: "Reset demo",
        emptyHistory: "No demo transfers yet.",
        transferSaved: "Demo transfer recorded locally. No funds moved.",
        insufficientBalance: "Not enough demo balance for this transfer.",
        invalidAmount: "Invalid amount.",
        recipientRequired: "Recipient required.",
        confirmReset: "Reset?",
        invalidDirection: "Choose two different assets.",
        balanceLimit: "Destination balance limit exceeded."
      };
      return (messages[key] || key).replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ""));
    } }
  };
  vm.runInNewContext(source, { document, window, localStorage });
  return { elements, store, documentListeners };
}

test("creates a local-only demo profile and simulates a transfer", () => {
  const { elements, store } = createWallet();

  elements.displayName.value = "Ucha";
  elements.profileForm.fire("submit");
  assert.equal(elements.walletPanel.hidden, false);
  assert.equal(elements.profileGreeting.textContent, "Demo profile: Ucha");
  assert.equal(elements.mainBalance.textContent, "750");

  elements.assetSelect.value = "pay";
  elements.recipient.value = "Demo shop";
  elements.amount.value = "10.25";
  elements.transferForm.fire("submit");

  assert.equal(elements.payBalance.textContent, "489.75");
  assert.equal(elements.historyList.children.length, 1);
  assert.equal(elements.historyList.children[0].children[0].textContent, "GG Pay → Demo shop");
  assert.match(store.get("ggcoin_demo_v1"), /"pay":489.75/);
});

test("rejects invalid and over-balance transfers without changing the balance", () => {
  const { elements } = createWallet();
  elements.displayName.value = "Ucha";
  elements.profileForm.fire("submit");

  elements.assetSelect.value = "pay";
  elements.recipient.value = "Demo shop";
  elements.amount.value = "0.004";
  elements.transferForm.fire("submit");
  assert.equal(elements.payBalance.textContent, "500");
  assert.equal(elements.transferMessage.textContent, "Invalid amount.");

  elements.amount.value = "501";
  elements.transferForm.fire("submit");
  assert.equal(elements.payBalance.textContent, "500");
  assert.equal(elements.transferMessage.textContent, "Not enough demo balance for this transfer.");
});

test("renders user-provided recipient text as text, not HTML", () => {
  const { elements } = createWallet();
  elements.displayName.value = "Ucha";
  elements.profileForm.fire("submit");

  const payload = "<img src=x>";
  elements.assetSelect.value = "pay";
  elements.recipient.value = payload;
  elements.amount.value = "1";
  elements.transferForm.fire("submit");

  assert.equal(elements.historyList.children[0].children[0].textContent, "GG Pay → " + payload);
  assert.equal(elements.historyList.children[0].children[0].innerHTML, "");
});

test("moves demo balance between GG Main and GG Pay without creating value", () => {
  const { elements, store } = createWallet();
  elements.displayName.value = "Ucha";
  elements.profileForm.fire("submit");

  elements.moveFrom.value = "main";
  elements.moveTo.value = "pay";
  elements.moveAmount.value = "25.50";
  elements.internalTransferForm.fire("submit");

  assert.equal(elements.mainBalance.textContent, "724.5");
  assert.equal(elements.payBalance.textContent, "525.5");
  assert.equal(elements.totalBalance.textContent, "1,250");
  assert.equal(elements.historyList.children.length, 1);
  assert.equal(elements.historyList.children[0].children[0].textContent, "GG Main → GG Pay");
  assert.equal(elements.historyList.children[0].children[1].textContent, "+25.5");
  assert.match(store.get("ggcoin_demo_v1"), /"main":724.5/);
  assert.match(store.get("ggcoin_demo_v1"), /"pay":525.5/);
});

test("rejects an internal transfer to the same demo asset", () => {
  const { elements } = createWallet();
  elements.displayName.value = "Ucha";
  elements.profileForm.fire("submit");

  elements.moveFrom.value = "main";
  elements.moveTo.value = "main";
  elements.moveAmount.value = "10";
  elements.internalTransferForm.fire("submit");

  assert.equal(elements.mainBalance.textContent, "750");
  assert.equal(elements.payBalance.textContent, "500");
  assert.equal(elements.internalTransferMessage.textContent, "Choose two different assets.");
});
