import type { ChargeSession, FuelUp, Trip, Vehicle, VehicleDoc, ServiceRecord } from "./types";

export const daysUntil = (iso: string, now = new Date()) => Math.ceil((new Date(iso).getTime() - now.getTime()) / 86400000);

/** Full-tank method: km driven between consecutive full fill-ups / litres added at the later fill-up. */
export function efficiency(ups: FuelUp[]): number | null {
  const s = [...ups].sort((a, b) => a.odometer - b.odometer).filter((u) => u.full);
  if (s.length < 2) return null;
  const km = s[s.length - 1].odometer - s[0].odometer;
  const litres = s.slice(1).reduce((a, u) => a + u.litres, 0);
  return litres > 0 ? km / litres : null;
}
export function evEfficiency(ch: ChargeSession[]): number | null {
  const s = [...ch].sort((a, b) => a.odometer - b.odometer);
  if (s.length < 2) return null;
  const kwh = s.slice(1).reduce((a, c) => a + c.kwh, 0);
  return kwh > 0 ? ((s[s.length - 1].odometer - s[0].odometer) / kwh) : null; // km per kWh
}
export function costPerKm(v: Vehicle, ups: FuelUp[], ch: ChargeSession[]): number | null {
  const rows = v.fuel === "ev" ? ch : ups; if (rows.length < 2) return null;
  const s = [...rows].sort((a, b) => a.odometer - b.odometer);
  const km = s[s.length - 1].odometer - s[0].odometer;
  const spend = s.slice(1).reduce((a, r) => a + r.cost, 0);
  return km > 0 ? spend / km : null;
}

/** 0–100 driving score from trip behaviour: penalise harsh events per 100 km and time overspeeding. */
export function drivingScore(trips: Trip[]): number {
  const km = trips.reduce((a, t) => a + t.km, 0); if (km === 0) return 100;
  const brakes = trips.reduce((a, t) => a + t.hardBrakes, 0), acc = trips.reduce((a, t) => a + t.hardAccels, 0);
  const over = trips.reduce((a, t) => a + t.overspeedPct * t.km, 0) / km;
  const per100 = ((brakes + acc) / km) * 100;
  return Math.max(0, Math.min(100, Math.round(100 - per100 * 1.5 - over * 0.8)));
}
export const percentileNearby = (score: number) => Math.min(99, Math.max(1, Math.round(score * 1.0 - 2)));

export type Urgency = "ok" | "soon" | "overdue";
export interface Suggestion { id: string; title: string; detail: string; urgency: Urgency; source: string; }

/** Manual-aware suggestions: official service intervals correlated against your actual odometer + records. */
export function suggestions(v: Vehicle, docs: VehicleDoc[], svc: ServiceRecord[], now = new Date()): Suggestion[] {
  const out: Suggestion[] = [];
  for (const d of docs.filter((d) => d.expires)) {
    const left = daysUntil(d.expires!, now);
    if (left < 0) out.push({ id: "d" + d.id, title: `${d.title} expired`, detail: `Expired ${-left} days ago. Driving uninsured/non-compliant risks a fine.`, urgency: "overdue", source: "Documents" });
    else if (left <= 30) out.push({ id: "d" + d.id, title: `${d.title} expires in ${left} days`, detail: "Renew now to avoid a lapse.", urgency: "soon", source: "Documents" });
  }
  const last = [...svc].sort((a, b) => b.odometer - a.odometer)[0];
  const sinceKm = v.odometer - (last?.odometer ?? 0);
  const sinceDays = last ? -daysUntil(last.date, now) : 999;
  const interval = v.fuel === "ev" ? { km: 20000, mo: 12 } : { km: 10000, mo: 12 };
  if (sinceKm >= interval.km || sinceDays > interval.mo * 30)
    out.push({ id: "svc", title: "Periodic service due", detail: `${sinceKm.toLocaleString()} km / ${Math.round(sinceDays / 30)} months since last service (manual: every ${interval.km.toLocaleString()} km or ${interval.mo} months).`, urgency: sinceKm > interval.km * 1.2 ? "overdue" : "soon", source: "Owner's manual" });
  if (v.fuel !== "ev" && v.odometer % 40000 > 35000)
    out.push({ id: "tim", title: "Timing belt / major service approaching", detail: "Manuals specify ~40,000 km inspection for belts and coolant.", urgency: "soon", source: "Owner's manual" });
  if (v.fuel === "ev") out.push({ id: "bat", title: "Keep battery between 20–80% for daily use", detail: "Reduces degradation; charge to 100% only before long trips.", urgency: "ok", source: "Battery guidance" });
  if (out.length === 0) out.push({ id: "ok", title: "All good", detail: "No upcoming documents or services need action.", urgency: "ok", source: "Velo" });
  return out.sort((a, b) => ["overdue", "soon", "ok"].indexOf(a.urgency) - ["overdue", "soon", "ok"].indexOf(b.urgency));
}

/** Transparent resale estimate: age + usage depreciation, bumped by documented service history. */
export function resaleEstimate(v: Vehicle, svc: ServiceRecord[], now = new Date()) {
  const age = Math.max(0, now.getFullYear() - v.year + (now.getMonth() >= 5 ? 0.5 : 0));
  let val = v.purchasePrice * Math.pow(0.88, age);
  const expectedKm = age * 12000; const excess = v.odometer - expectedKm;
  val *= 1 - Math.max(-0.05, Math.min(0.2, excess / 200000));
  const verified = svc.length >= Math.max(1, Math.floor(age)) ? 0.04 : 0;
  val *= 1 + verified;
  return { low: Math.round(val * 0.94), mid: Math.round(val), high: Math.round(val * 1.06), historyBonus: verified > 0 };
}
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
