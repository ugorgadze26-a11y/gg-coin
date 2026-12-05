// GG Coin interactive prototype. This is not authentication or a blockchain wallet.
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "ggcoin_demo_v1";
  const MAX_HISTORY = 50;
  const MAX_BALANCE = 1_000_000;
  const initialState = () => ({ name: "", main: 750, pay: 500, history: [] });

  let state = initialState();
  let authMessageKey = "";
  let transferMessageKey = "";
  let internalTransferMessageKey = "";

  const fallbackMessages = {
    demoProfile: "Demo profile: {name}",
    minName: "Please enter a name with at least 2 characters.",
    maxName: "The display name must be 24 characters or fewer.",
    recipientRequired: "Enter a recipient label and a positive amount.",
    invalidAmount: "Enter an amount with up to 2 decimal places.",
    insufficientBalance: "Not enough demo balance for this transfer.",
    transferSaved: "Demo transfer recorded locally. No funds moved.",
    emptyHistory: "No demo transfers yet.",
    confirmReset: "Reset this local demo profile and its sample history?",
    invalidDirection: "Choose two different assets.",
    balanceLimit: "The destination demo balance would exceed the allowed limit."
  };

  const t = (key, vars = {}) => {
    const translated = window.GG_I18N?.t?.(key, vars);
    const template = translated ?? fallbackMessages[key] ?? key;
    return String(template).replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ""));
  };

  function normalizeState(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return initialState();

    const name = typeof value.name === "string" ? value.name.trim().slice(0, 24) : "";
    const validBalance = (number) =>
      typeof number === "number" && Number.isFinite(number) && number >= 0 && number <= MAX_BALANCE;
    const main = validBalance(value.main) ? value.main : 750;
    const pay = validBalance(value.pay) ? value.pay : 500;
    const history = Array.isArray(value.history)
      ? value.history.slice(-MAX_HISTORY).flatMap((item) => {
          if (!item || typeof item !== "object" ||
              !Number.isFinite(item.amount) || item.amount <= 0 || item.amount > MAX_BALANCE) return [];
          const amount = Math.round(item.amount * 100) / 100;
          const at = typeof item.at === "string" ? item.at : "";
          if (item.kind === "internal" &&
              ["main", "pay"].includes(item.from) &&
              ["main", "pay"].includes(item.to) && item.from !== item.to) {
            return [{ kind: "internal", from: item.from, to: item.to, amount, at }];
          }
          if ((item.asset === "GG Main" || item.asset === "GG Pay") &&
              typeof item.to === "string" && item.to.trim().length > 0 && item.to.length <= 24) {
            return [{ kind: "external", asset: item.asset, to: item.to.trim(), amount, at }];
          }
          return [];
        })
      : [];

    return { name, main, pay, history };
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      // Storage may be disabled or full; the demo remains usable for this page session.
    }
  }

  function load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) state = normalizeState(JSON.parse(stored));
    } catch (error) {
      state = initialState();
    }
  }

  function formatAmount(value) {
    return new Intl.NumberFormat(document.documentElement.lang || "en", {
      maximumFractionDigits: 2
    }).format(value);
  }

  function render() {
    const active = state.name.length >= 2;
    $("authPanel").hidden = active;
    $("walletPanel").hidden = !active;
    $("authMessage").textContent = authMessageKey ? t(authMessageKey) : "";

    if (!active) return;

    $("profileGreeting").textContent = t("demoProfile", { name: state.name });
    $("resetDemo").textContent = t("resetDemo");
    $("transferMessage").textContent = transferMessageKey ? t(transferMessageKey) : "";
    $("internalTransferMessage").textContent = internalTransferMessageKey ? t(internalTransferMessageKey) : "";
    $("mainBalance").textContent = formatAmount(state.main);
    $("payBalance").textContent = formatAmount(state.pay);
    $("totalBalance").textContent = formatAmount(state.main + state.pay);

    const list = $("historyList");
    list.replaceChildren();

    if (state.history.length === 0) {
      const item = document.createElement("li");
      item.className = "empty-history";
      item.textContent = t("emptyHistory");
      list.append(item);
      return;
    }

    state.history.slice().reverse().forEach((entry) => {
      const item = document.createElement("li");
      const description = document.createElement("span");
      const amount = document.createElement("b");
      if (entry.kind === "internal") {
        const names = { main: "GG Main", pay: "GG Pay" };
        description.textContent = names[entry.from] + " → " + names[entry.to];
        amount.textContent = "+" + formatAmount(entry.amount);
      } else {
        description.textContent = entry.asset + " → " + entry.to;
        amount.textContent = "−" + formatAmount(entry.amount);
      }
      item.append(description, amount);
      list.append(item);
    });
  }

  $("profileForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("displayName").value.trim();

    if (name.length < 2) {
      authMessageKey = "minName";
      render();
      return;
    }

    if (name.length > 24) {
      authMessageKey = "maxName";
      render();
      return;
    }

    state = initialState();
    state.name = name;
    authMessageKey = "";
    transferMessageKey = "";
    save();
    render();
  });

  $("transferForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const asset = $("assetSelect").value;
    const recipient = $("recipient").value.trim();
    const rawValue = $("amount").value.trim();
    const rawAmount = Number(rawValue);
    const amount = Math.round(rawAmount * 100) / 100;

    transferMessageKey = "";

    if (!recipient || recipient.length > 24) {
      transferMessageKey = "recipientRequired";
      render();
      return;
    }

    if (!/^\\d+(?:\\.\\d{1,2})?$/.test(rawValue) || !Number.isFinite(rawAmount) || rawAmount <= 0 || amount <= 0) {
      transferMessageKey = "invalidAmount";
      render();
      return;
    }

    if (asset !== "main" && asset !== "pay") {
      transferMessageKey = "invalidAmount";
      render();
      return;
    }

    if (amount > state[asset]) {
      transferMessageKey = "insufficientBalance";
      render();
      return;
    }

    state[asset] = Math.round((state[asset] - amount) * 100) / 100;
    state.history.push({
      kind: "external",
      asset: asset === "pay" ? "GG Pay" : "GG Main",
      to: recipient,
      amount,
      at: new Date().toISOString()
    });
    state.history = state.history.slice(-MAX_HISTORY);
    save();
    transferMessageKey = "transferSaved";
    render();
    $("transferForm").reset();
  });

  $("internalTransferForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const from = $("moveFrom").value;
    const to = $("moveTo").value;
    const rawValue = $("moveAmount").value.trim();
    const amount = Number(rawValue);
    internalTransferMessageKey = "";

    if (!["main", "pay"].includes(from) || !["main", "pay"].includes(to) || from === to) {
      internalTransferMessageKey = "invalidDirection";
      render();
      return;
    }
    if (!/^\\d+(?:\\.\\d{1,2})?$/.test(rawValue) || !Number.isFinite(amount) || amount <= 0) {
      internalTransferMessageKey = "invalidAmount";
      render();
      return;
    }
    if (amount > state[from]) {
      internalTransferMessageKey = "insufficientBalance";
      render();
      return;
    }
    if (state[to] + amount > MAX_BALANCE) {
      internalTransferMessageKey = "balanceLimit";
      render();
      return;
    }

    state[from] = Math.round((state[from] - amount) * 100) / 100;
    state[to] = Math.round((state[to] + amount) * 100) / 100;
    state.history.push({ kind: "internal", from, to, amount, at: new Date().toISOString() });
    state.history = state.history.slice(-MAX_HISTORY);
    save();
    internalTransferMessageKey = "transferSaved";
    render();
    $("internalTransferForm").reset();
  });

  $("resetDemo").addEventListener("click", () => {
    if (!window.confirm(t("confirmReset"))) return;
    state = initialState();
    authMessageKey = "";
    transferMessageKey = "";
    internalTransferMessageKey = "";
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Ignore unavailable browser storage.
    }
    $("profileForm").reset();
    $("transferForm").reset();
    $("internalTransferForm").reset();
    render();
  });

  $("clearHistory").addEventListener("click", () => {
    state.history = [];
    save();
    render();
  });

  $("year").textContent = String(new Date().getFullYear());
  load();
  render();
  document.addEventListener("ggcoin:languagechange", render);
})();
