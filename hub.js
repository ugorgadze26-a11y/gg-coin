(() => {
  "use strict";
  const KEY = "gghub_demo_requests_v1";
  const form = document.getElementById("requestForm");
  const type = document.getElementById("serviceType");
  const details = document.getElementById("requestDetails");
  const list = document.getElementById("requestList");
  const status = document.getElementById("formStatus");
  const clear = document.getElementById("clearRequests");
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(value) ? value.filter(x => x && typeof x.type === "string" && typeof x.details === "string").slice(-30) : [];
    } catch { return []; }
  };
  let requests = read();
  const render = () => {
    list.replaceChildren();
    if (!requests.length) {
      const empty = document.createElement("li");
      empty.textContent = "მოთხოვნები ჯერ არ არის.";
      list.append(empty);
      return;
    }
    requests.slice().reverse().forEach((request, index) => {
      const item = document.createElement("li");
      const title = document.createElement("b");
      title.textContent = request.type + " — ";
      const description = document.createElement("span");
      description.textContent = request.details;
      const meta = document.createElement("small");
      meta.style.display = "block";
      meta.style.marginTop = "5px";
      meta.textContent = "დემო ჩანაწერი #" + (requests.length - index);
      item.append(title, description, meta);
      list.append(item);
    });
  };
  form.addEventListener("submit", event => {
    event.preventDefault();
    const service = type.value.trim();
    const description = details.value.trim();
    if (!service || description.length < 8) {
      status.textContent = "აირჩიე სერვისი და აღწერე საჭიროება მინიმუმ 8 სიმბოლოთი.";
      return;
    }
    requests.push({ type: service, details: description.slice(0, 400), createdAt: new Date().toISOString() });
    requests = requests.slice(-30);
    try {
      localStorage.setItem(KEY, JSON.stringify(requests));
      status.textContent = "დემო-მოთხოვნა ამ ბრაუზერში შეინახა. ის არ გაგზავნილა.";
    } catch {
      status.textContent = "ბრაუზერის მეხსიერება მიუწვდომელია — ჩანაწერი ვერ შეინახა.";
      requests.pop();
      return;
    }
    form.reset();
    render();
  });
  clear.addEventListener("click", () => {
    requests = [];
    try { localStorage.removeItem(KEY); status.textContent = "დემო-მოთხოვნები გასუფთავდა."; }
    catch { status.textContent = "ბრაუზერის მეხსიერება მიუწვდომელია."; }
    render();
  });
  render();
})();