Object.assign(translations.ms, {
  tools: "Tools",
  navEnt: "Indeks Entomologi",
  navUnits: "Penukar Unit",
  navDates: "Kalkulator Tarikh",
  currentWeek: "Minggu Epid Semasa",
  unitDesc: "Tukar unit ukuran dengan pantas.",
  category: "Kategori",
  amount: "Nilai",
  from: "Daripada",
  to: "Kepada",
  swap: "Tukar arah",
  dateDesc: "Semak minggu epidemiologi dan kira tempoh atau tarikh.",
  weekLookup: "Semak minggu epidemiologi",
  date: "Tarikh",
  difference: "Bilangan hari antara tarikh",
  start: "Tarikh mula",
  end: "Tarikh akhir",
  offset: "Tambah atau tolak hari",
  daysOffset: "Bilangan hari",
  weekRule: "Minggu bermula Ahad; minggu pertama mengandungi 4 Januari.",
  diffRule:
    "Perbezaan hari tanpa mengira hari mula; nilai negatif jika tarikh akhir lebih awal.",
  offsetRule: "Gunakan nombor negatif untuk menolak hari.",
  days: "hari",
});
Object.assign(translations.en, {
  tools: "Tools",
  navEnt: "Entomological Indices",
  navUnits: "Unit Converter",
  navDates: "Date Calculator",
  currentWeek: "Current Epid Week",
  unitDesc: "Quickly convert measurement units.",
  category: "Category",
  amount: "Value",
  from: "From",
  to: "To",
  swap: "Swap units",
  dateDesc: "Look up epidemiological weeks and calculate dates or durations.",
  weekLookup: "Epidemiological week lookup",
  date: "Date",
  difference: "Days between dates",
  start: "Start date",
  end: "End date",
  offset: "Add or subtract days",
  daysOffset: "Number of days",
  weekRule: "Weeks start on Sunday; week one contains January 4.",
  diffRule:
    "Elapsed days excluding the start date; negative if the end date is earlier.",
  offsetRule: "Use a negative number to subtract days.",
  days: "days",
});
const el = (id) => document.getElementById(id);
const day = 86400000;
function weekStart(y) {
  const d = new Date(Date.UTC(y, 0, 4));
  return +d - d.getUTCDay() * day;
}
function epiWeek(d) {
  let y = d.getUTCFullYear();
  if (+d < weekStart(y)) y--;
  else if (+d >= weekStart(y + 1)) y++;
  const w = Math.floor((+d - weekStart(y)) / (7 * day)) + 1;
  const a = weekStart(y) + (w - 1) * 7 * day;
  return { y, w, a, b: a + 6 * day };
}
function todayMY() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kuala_Lumpur",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
function parseDate(s) {
  return s ? new Date(s + "T00:00:00Z") : new Date(NaN);
}
function dateText(d) {
  return new Intl.DateTimeFormat(language === "ms" ? "ms-MY" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}
function weekText(e) {
  return (
    (language === "ms" ? "ME " : "EW ") +
    String(e.w).padStart(2, "0") +
    "/" +
    e.y
  );
}
function rangeText(e) {
  return dateText(e.a) + " – " + dateText(e.b);
}
function updateNow() {
  const e = epiWeek(parseDate(todayMY()));
  el("epi-now").textContent = weekText(e);
  el("epi-range").textContent = rangeText(e);
}
const categories = {
  length: [
    "Panjang",
    "Length",
    [
      ["mm", 0.001],
      ["cm", 0.01],
      ["m", 1],
      ["km", 1000],
      ["in", 0.0254],
      ["ft", 0.3048],
      ["mi", 1609.344],
    ],
  ],
  area: [
    "Luas",
    "Area",
    [
      ["cm²", 0.0001],
      ["m²", 1],
      ["km²", 1e6],
      ["ha", 1e4],
      ["ft²", 0.09290304],
      ["acre", 4046.8564224],
    ],
  ],
  volume: [
    "Isipadu",
    "Volume",
    [
      ["mL", 0.001],
      ["L", 1],
      ["m³", 1000],
      ["cm³", 0.001],
      ["US gal", 3.785411784],
      ["UK gal", 4.54609],
    ],
  ],
  mass: [
    "Jisim",
    "Mass",
    [
      ["mg", 0.000001],
      ["g", 0.001],
      ["kg", 1],
      ["t", 1000],
      ["lb", 0.45359237],
      ["oz", 0.028349523125],
    ],
  ],
  temperature: [
    "Suhu",
    "Temperature",
    [
      ["°C", 1],
      ["°F", 1],
      ["K", 1],
    ],
  ],
  ratio: [
    "Nisbah",
    "Ratio",
    [
      ["%", 0.01],
      ["fraction", 1],
      ["ppm", 0.000001],
    ],
  ],
};
function option(select, value, label) {
  const o = document.createElement("option");
  o.value = value;
  o.textContent = label;
  select.append(o);
}
function categoryLabels() {
  const v = el("category").value || "length";
  el("category").replaceChildren();
  Object.entries(categories).forEach(([k, c]) =>
    option(el("category"), k, c[language === "ms" ? 0 : 1]),
  );
  el("category").value = v;
}
function unitLabels() {
  const cat = el("category").value;
  const units = categories[cat][2];
  for (const id of ["fromUnit", "toUnit"]) {
    const x = el(id);
    x.replaceChildren();
    units.forEach(([u]) =>
      option(
        x,
        u,
        u === "fraction" ? (language === "ms" ? "Pecahan" : "Fraction") : u,
      ),
    );
  }
  el("toUnit").selectedIndex = 1;
  convert();
}
function convert() {
  const cat = el("category").value,
    a = el("fromUnit").value,
    b = el("toUnit").value,
    n = Number(el("amount").value);
  let r = NaN;
  if (el("amount").value !== "" && Number.isFinite(n)) {
    if (cat === "temperature") {
      const c = a === "°F" ? ((n - 32) * 5) / 9 : a === "K" ? n - 273.15 : n;
      if (c >= -273.150000001)
        r = b === "°F" ? (c * 9) / 5 + 32 : b === "K" ? c + 273.15 : c;
    } else if (cat === "ratio" || n >= 0) {
      const u = Object.fromEntries(categories[cat][2]);
      r = (n * u[a]) / u[b];
    }
  }
  el("unitResult").textContent = Number.isFinite(r)
    ? new Intl.NumberFormat(language === "ms" ? "ms-MY" : "en-GB", {
        maximumSignificantDigits: 12,
      }).format(r) +
      " " +
      (b === "fraction" ? "" : b)
    : "—";
}
function updateDates() {
  const a = parseDate(el("weekDate").value);
  if (Number.isFinite(+a)) {
    const e = epiWeek(a);
    el("weekResult").textContent = weekText(e);
    el("weekRange").textContent = rangeText(e);
  } else {
    el("weekResult").textContent = "—";
    el("weekRange").textContent = "";
  }
  const diff =
    (parseDate(el("endDate").value) - parseDate(el("startDate").value)) / day;
  el("diffResult").textContent = Number.isFinite(diff)
    ? diff + " " + t("days")
    : "—";
  const n = Number(el("dayOffset").value),
    base = parseDate(el("baseDate").value),
    out = new Date(+base + n * day);
  el("offsetResult").textContent =
    el("dayOffset").value !== "" &&
    Number.isSafeInteger(n) &&
    Number.isFinite(+out) &&
    out.getUTCFullYear() >= 1 &&
    out.getUTCFullYear() <= 9999
      ? dateText(out)
      : "—";
}
function resetDates() {
  for (const id of ["weekDate", "startDate", "endDate", "baseDate"])
    el(id).value = todayMY();
  el("dayOffset").value = 7;
  updateDates();
}
function menu(open) {
  el("tool-menu").hidden = !open;
  el("tool-toggle").setAttribute("aria-expanded", String(open));
}
function route() {
  const ids = ["entomology", "units", "dates"];
  const id = ids.includes(location.hash.slice(1))
    ? location.hash.slice(1)
    : "entomology";
  ids.forEach((k) => (el(k).hidden = k !== id));
  document.querySelectorAll("#tool-menu a").forEach((a) => {
    if (a.hash === "#" + id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title =
    "PKA Tools | " +
    t({ entomology: "title", units: "navUnits", dates: "navDates" }[id]);
  menu(false);
}
el("tool-toggle").addEventListener("click", () => menu(el("tool-menu").hidden));
document.addEventListener("click", (e) => {
  if (!e.target.closest(".tool-nav")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !el("tool-menu").hidden) {
    menu(false);
    el("tool-toggle").focus();
  }
});
el("tool-menu").addEventListener("click", () => menu(false));
window.addEventListener("hashchange", route);
el("category").addEventListener("change", unitLabels);
["amount", "fromUnit", "toUnit"].forEach((id) =>
  el(id).addEventListener("input", convert),
);
el("swap").addEventListener("click", () => {
  const a = el("fromUnit").value;
  el("fromUnit").value = el("toUnit").value;
  el("toUnit").value = a;
  convert();
});
el("unitReset").addEventListener("click", () => {
  el("category").value = "length";
  el("amount").value = 1;
  unitLabels();
});
["weekDate", "startDate", "endDate", "baseDate", "dayOffset"].forEach((id) =>
  el(id).addEventListener("input", updateDates),
);
el("dateReset").addEventListener("click", resetDates);
categoryLabels();
unitLabels();
resetDates();
document.addEventListener("pka-language", () => {
  categoryLabels();
  const a = el("fromUnit").value,
    b = el("toUnit").value;
  unitLabels();
  el("fromUnit").value = a;
  el("toUnit").value = b;
  convert();
  updateDates();
  updateNow();
  route();
});
setLanguage(language);
setInterval(updateNow, 30000);
