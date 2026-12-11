const translations = {
  ms: {
    // brand: "Utiliti kesihatan awam",
    eyebrow: "PEMANTAUAN VEKTOR / KALKULATOR",
    title: "Kalkulator Indeks Entomologi Aedes",
    subtitle:
      "Pengiraan AI, BI dan CI yang pantas untuk pemeriksaan pembiakan Aedes di lapangan.",
    inputTitle: "Data pemeriksaan",
    inputDesc: "Masukkan jumlah berdasarkan hasil pemeriksaan.",
    premises: "Premis",
    containers: "Bekas",
    pTotal: "Premis diperiksa",
    pPositive: "Premis positif",
    cTotal: "Bekas diperiksa",
    cPositive: "Bekas positif",
    calculate: "Kira indeks",
    reset: "Set semula",
    results: "Keputusan pengiraan",
    live: "Dikemas kini secara automatik.",
    aiFormula: "(Premis positif ÷ Premis diperiksa) × 100",
    biFormula: "(Bekas positif ÷ Premis diperiksa) × 100",
    ciFormula: "(Bekas positif ÷ Bekas diperiksa) × 100",
    noteTitle: "Nota penggunaan",
    note: "Alat bantuan pengiraan sahaja. Semak ketepatan data pemeriksaan sebelum menggunakan keputusan dalam laporan rasmi.",
    footer: "Utiliti pengiraan untuk Pembantu Kesihatan Awam.",
    credit: "Dibangunkan oleh Tidak Tau",
    dark: "Aktifkan mod gelap",
    light: "Aktifkan mod cerah",
    invalid: "Masukkan nombor bulat bukan negatif.",
    pWarning: "Premis positif melebihi premis diperiksa.",
    cWarning: "Bekas positif melebihi bekas diperiksa.",
  },
  en: {
    // brand: "Public health utilities",
    eyebrow: "VECTOR SURVEILLANCE / CALCULATOR",
    title: "Aedes Entomological Index Calculator",
    subtitle:
      "Quick AI, BI and CI calculations for Aedes breeding site inspections in the field.",
    inputTitle: "Inspection data",
    inputDesc: "Enter the totals from your inspection.",
    premises: "Premises",
    containers: "Containers",
    pTotal: "Premises inspected",
    pPositive: "Positive premises",
    cTotal: "Containers inspected",
    cPositive: "Positive containers",
    calculate: "Calculate indices",
    reset: "Reset",
    results: "Calculation results",
    live: "Updates automatically.",
    aiFormula: "(Positive premises ÷ Premises inspected) × 100",
    biFormula: "(Positive containers ÷ Premises inspected) × 100",
    ciFormula: "(Positive containers ÷ Containers inspected) × 100",
    noteTitle: "Usage note",
    note: "Calculation aid only. Verify inspection data before using results in official reports.",
    footer: "Calculation utilities for Public Health Assistants.",
    credit: "Developed by Unknown",
    dark: "Enable dark mode",
    light: "Enable light mode",
    invalid: "Enter non-negative whole numbers.",
    pWarning: "Positive premises exceed inspected premises.",
    cWarning: "Positive containers exceed inspected containers.",
  },
};
function saved(k) {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
}
function store(k, v) {
  try {
    localStorage.setItem(k, v);
  } catch {}
}
let language = saved("pka-language") === "en" ? "en" : "ms";
const t = (k) => translations[language][k];
function themeUpdate() {
  const dark = document.documentElement.dataset.theme === "dark";
  const b = document.getElementById("theme");
  b.setAttribute("aria-label", t(dark ? "light" : "dark"));
  b.title = t(dark ? "light" : "dark");
  document.querySelector("meta[name=theme-color]").content = dark
    ? "#0e1925"
    : "#f3f7fa";
}
function setLanguage(v) {
  language = v;
  document.documentElement.lang = v;
  document.title = "PKA Tools | " + t("title");
  document
    .querySelectorAll("[data-t]")
    .forEach((el) => (el.textContent = t(el.dataset.t)));
  ["ms", "en"].forEach((k) =>
    document.getElementById(k).setAttribute("aria-pressed", String(k === v)),
  );
  store("pka-language", v);
  themeUpdate();
  document.dispatchEvent(new Event("pka-language"));
}
["ms", "en"].forEach((k) =>
  document.getElementById(k).addEventListener("click", () => setLanguage(k)),
);
document.getElementById("theme").addEventListener("click", () => {
  const v =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = v;
  store("pka-theme", v);
  themeUpdate();
});
document.getElementById("current-year").textContent =
  new Date().getFullYear() === 2026
    ? "2026"
    : "2026–" + new Date().getFullYear();
setLanguage(language);
