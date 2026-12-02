export type Mode = "system" | "light" | "dark";
const KEY = "velo.theme";
export const getMode = (): Mode => { try { const m = localStorage.getItem(KEY); if (m === "light" || m === "dark") return m; } catch { /* ignore */ } return "system"; };
const resolve = (m: Mode) => (m === "system" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : m);
export function applyMode(m: Mode) {
  try { m === "system" ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, m); } catch { /* ignore */ }
  const t = resolve(m); document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "light" ? "#f4f5f9" : "#070b14");
}
