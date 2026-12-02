import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { seed, type State } from "./seed";

const KEY = "velo.state.v1";
const load = (): State => {
  try { const r = localStorage.getItem(KEY); if (r) return { ...seed(), ...JSON.parse(r.replace(/Gowtham H\./g, "Bhagath C.")) }; } catch { /* ignore */ }
  return seed();
};
interface Ctx { s: State; set: (f: (s: State) => State) => void; reset: () => void; vehicle: State["vehicles"][number]; }
const C = createContext<Ctx>(null as never);
export const uid = () => Math.random().toString(36).slice(2, 9);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(load);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } }, [s]);
  const v = useMemo(() => ({
    s, set: (f: (s: State) => State) => setS(f), reset: () => setS(seed()),
    vehicle: s.vehicles.find((x) => x.id === s.activeId) ?? s.vehicles[0],
  }), [s]);
  return <C.Provider value={v}>{children}</C.Provider>;
}
export const useStore = () => useContext(C);
