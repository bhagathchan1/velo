import { useState } from "react";
import { useStore } from "../lib/store";
import { inr, resaleEstimate } from "../lib/analytics";
import { Card } from "../components/ui";

const TRANSFER = ["Clear pending challans & loans (Form 35 if hypothecated)", "Form 29/30 signed by seller and buyer", "Insurance transferred to buyer (or NCB retained)", "Latest PUC & service history shared via Velo", "Deregister from FASTag / chargers / OEM app", "Handover keys, manuals & spare"];
export default function Lifecycle() {
  const { s, vehicle: v } = useStore();
  const svc = s.service.filter((x) => x.vehicleId === v.id);
  const r = resaleEstimate(v, svc);
  const [chk, setChk] = useState<number[]>([]);
  const [t, setT] = useState({ price: 1100000, km: 12000, years: 5, mpg: 15, fuelPrice: 102 });
  const energy = (t.km * t.years * t.fuelPrice) / t.mpg;
  const dep = t.price * 0.5;
  const tco = t.price + energy + 25000 * t.years + 7000 * t.years - dep;
  const owned = new Date().getFullYear() - v.year;
  return (
    <>
      <div><h2>Layers 1 & 6</h2><h1>Lifecycle</h1></div>
      <Card><b>Resale value estimate</b>
        <span className="big">{inr(r.mid)}</span><span className="mut">Range {inr(r.low)} – {inr(r.high)} · age {owned}y · {v.odometer.toLocaleString()} km</span>
        <span className={r.historyBonus ? "ok" : "mut"}>{r.historyBonus ? "✓ +4% for complete verified service history in Velo" : "Log every service in Velo to unlock a verified-history premium"}</span></Card>
      <Card><b>Share a verified vehicle report</b>
        <span className="mut">Odometer, service log, documents and fault history as a single tamper-evident summary for buyers.</span>
        <button onClick={() => navigator.clipboard?.writeText(`${v.make} ${v.model} ${v.year} · ${v.odometer} km · ${svc.length} service records · Velo verified`)}>Copy summary</button></Card>
      <h2>Transfer checklist</h2>
      <div className="list">{TRANSFER.map((x, i) => <label key={x} className="item"><span><input type="checkbox" style={{ width: "auto" }} checked={chk.includes(i)} onChange={() => setChk((c) => (c.includes(i) ? c.filter((y) => y !== i) : [...c, i]))} /> {x}</span></label>)}</div>
      <h2>Buying next? Total cost of ownership</h2>
      <Card>
        {([["price", "Price ₹"], ["km", "km / year"], ["years", "Years held"], ["mpg", "km per litre"], ["fuelPrice", "Fuel ₹/l"]] as const).map(([k, l]) =>
          <label key={k}>{l}<input type="number" value={t[k]} onChange={(e) => setT({ ...t, [k]: +e.target.value })} /></label>)}
        <span className="mut">5-yr estimate incl. insurance ₹25k/yr, maintenance ₹7k/yr, 50% resale</span>
        <span className="big">{inr(tco)}</span><span className="mut">≈ {inr(tco / (t.km * t.years || 1))} per km</span></Card>
      <Card><b>Scrappage</b><span className="mut">Vehicles older than 15 years may qualify for scrappage via a registered facility (RVSF) and a certificate-linked incentive on a new purchase. Confirm current rules locally.</span></Card>
    </>
  );
}
