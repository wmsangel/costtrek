/** New Year greeting window: 24.12.2026 – 10.01.2027 by the visitor's own date. */
export const NY_STORAGE_KEY = "cc-ny2027-closed";

export function inNewYearWindow(d: Date): boolean {
  const day = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  return day >= 20261224 && day <= 20270110;
}

/** Runs in <body> before first paint, so the strip never shifts the page later. */
export const NY_SCRIPT = `(function(){try{var f=${inNewYearWindow.toString()};if(f(new Date())&&!localStorage.getItem('${NY_STORAGE_KEY}')){document.documentElement.dataset.ny='1';}}catch(e){}})();`;
