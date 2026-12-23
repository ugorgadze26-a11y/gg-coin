(() => {
  "use strict";
  const KEY = "gghub_demo_requests_v1";
  const byId = id => document.getElementById(id);
  const form = byId("requestForm"), type = byId("serviceType"), details = byId("requestDetails");
  const list = byId("requestList"), status = byId("formStatus"), clear = byId("clearRequests");
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(value) ? value.filter(x => x && typeof x.type === "string" && typeof x.details === "string").slice(-30) : [];
    } catch { return []; }
  };
  let requests = read();
  const render = () => {
    list.replaceChildren();
    if (!requests.length) { const empty = document.createElement("li"); empty.textContent = "მოთხოვნები ჯერ არ არის."; list.append(empty); return; }
    requests.slice().reverse().forEach((request, index) => {
      const item = document.createElement("li"), title = document.createElement("b"), description = document.createElement("span"), meta = document.createElement("small");
      title.textContent = request.type + " — "; description.textContent = request.details;
      meta.style.display = "block"; meta.style.marginTop = "5px"; meta.textContent = "დემო ჩანაწერი #" + (requests.length - index);
      item.append(title, description, meta); list.append(item);
    });
  };
  form.addEventListener("submit", event => {
    event.preventDefault();
    const service = type.value.trim(), description = details.value.trim();
    if (!service || description.length < 8) { status.textContent = "აირჩიე სერვისი და აღწერე საჭიროება მინიმუმ 8 სიმბოლოთი."; return; }
    requests.push({ type: service, details: description.slice(0, 400), createdAt: new Date().toISOString() });
    requests = requests.slice(-30);
    try { localStorage.setItem(KEY, JSON.stringify(requests)); status.textContent = "დემო-მოთხოვნა ამ ბრაუზერში შეინახა. ის არ გაგზავნილა."; }
    catch { status.textContent = "ბრაუზერის მეხსიერება მიუწვდომელია — ჩანაწერი ვერ შეინახა."; requests.pop(); return; }
    form.reset(); render();
  });
  clear.addEventListener("click", () => {
    requests = [];
    try { localStorage.removeItem(KEY); status.textContent = "დემო-მოთხოვნები გასუფთავდა."; }
    catch { status.textContent = "ბრაუზერის მეხსიერება მიუწვდომელია."; }
    render();
  });

  const fields = {
    bizName: "previewName", bizCategory: "previewCategory", bizTagline: "previewTagline",
    bizAbout: "previewAbout", bizHours: "previewHours", bizServices: "previewServices"
  };
  const defaults = { bizName:"მაგალითი კაფე", bizCategory:"კაფე და კვება", bizTagline:"კარგი გემო და სასიამოვნო გარემო", bizAbout:"ჩვენი გუნდი ზრუნავს ხარისხიან მომსახურებასა და მეგობრულ გარემოზე.", bizHours:"ორშაბათი–შაბათი · 10:00–20:00", bizServices:"ყავა და სასმელები\nმსუბუქი კერძები\nწასაღები შეკვეთები" };
  const builder = byId("builderForm"), builderStatus = byId("builderStatus");
  const safeValue = id => byId(id).value.trim();
  const updatePreview = () => Object.entries(fields).forEach(([inputId, outputId]) => {
    byId(outputId).textContent = safeValue(inputId) || (inputId === "bizName" ? "თქვენი ბიზნესი" : "");
  });
  builder.addEventListener("input", updatePreview);
  byId("resetBuilder").addEventListener("click", () => {
    Object.entries(defaults).forEach(([id, value]) => { byId(id).value = value; });
    updatePreview(); builderStatus.textContent = "საწყისი მაგალითი აღდგა.";
  });
  byId("downloadPreview").addEventListener("click", () => {
    const name = safeValue("bizName") || "თქვენი ბიზნესი";
    const category = safeValue("bizCategory"), tagline = safeValue("bizTagline");
    const about = safeValue("bizAbout"), hours = safeValue("bizHours"), services = safeValue("bizServices");
    const escapeHtml = value => value.replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
    const lines = services.split(/\r?\n/).map(line => "<li>" + escapeHtml(line) + "</li>").join("");
    const html = "<!doctype html><html lang='ka'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>" + escapeHtml(name) + "</title><style>body{font:16px system-ui;margin:0;background:#f6f4ef;color:#202638}main{max-width:720px;margin:8vh auto;padding:32px}header{padding:30px;background:#e9e6de;border-radius:16px}h1{font-size:clamp(30px,6vw,48px)}section{padding:18px 4px}li,p{line-height:1.65}footer{padding:16px;background:#17243b;color:white;border-radius:10px;font-size:12px}</style><main><header><small>" + escapeHtml(category) + "</small><h1>" + escapeHtml(name) + "</h1><p>" + escapeHtml(tagline) + "</p></header><section><h2>ჩვენ შესახებ</h2><p>" + escapeHtml(about) + "</p><h2>მომსახურება</h2><ul>" + lines + "</ul><h2>სამუშაო საათები</h2><p>" + escapeHtml(hours) + "</p></section><footer>GG Hub-ის სატესტო ნიმუში — ჯერ არ არის გამოქვეყნებული.</footer></main></html>";
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob), link = document.createElement("a");
    link.href = url; link.download = "gg-hub-business-demo.html"; document.body.append(link); link.click(); link.remove(); URL.revokeObjectURL(url);
    builderStatus.textContent = "HTML ნიმუში ჩამოტვირთვისთვის მომზადდა. ეს ფაილი ჯერ არ არის გამოქვეყნებული.";
  });
  updatePreview(); render();
})();