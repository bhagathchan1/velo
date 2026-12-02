import { useState } from "react";
import { uid, useStore } from "../lib/store";
import { costPerKm, drivingScore, efficiency, evEfficiency, inr, percentileNearby } from "../lib/analytics";
import { Bar, Card, Spark } from "../components/ui";

export default function Stats() {
  const { s, set, vehicle: v } = useStore();
  const ev = v.fuel === "ev";
  const ups = s.fuelUps.filter((x) => x.vehicleId === v.id).sort((a, b) => a.date.localeCompare(b.date));
  const ch = s.charges.filter((x) => x.vehicleId === v.id).sort((a, b) => a.date.localeCompare(b.date));
  const trips = s.trips.filter((t) => t.vehicleId === v.id);
  const score = drivingScore(trips), eff = ev ? evEfficiency(ch) : efficiency(ups), cpk = costPerKm(v, ups, ch);
  const [form, setForm] = useState({ qty: "", cost: "", odo: String(v.odometer) });
  const add = (e: React.FormEvent) => { e.preventDefault(); const q = +form.qty, c = +form.cost, o = +form.odo; if (!q || !c || !o) return;
    set((x) => ({ ...x, vehicles: x.vehicles.map((w) => (w.id === v.id ? { ...w, odometer: Math.max(w.odometer, o) } : w)),
      ...(ev ? { charges: [...x.charges, { id: uid(), vehicleId: v.id, date: new Date().toISOString().slice(0, 10), odometer: o, kwh: q, cost: c }] }
             : { fuelUps: [...x.fuelUps, { id: uid(), vehicleId: v.id, date: new Date().toISOString().slice(0, 10), odometer: o, litres: q, cost: c, full: true }] }) }));
    setForm({ qty: "", cost: "", odo: String(o) }); };
  const totalSpend = (ev ? ch : ups).reduce((a, r) => a + r.cost, 0);
  const effSeries = ev ? [] : ups.slice(1).map((u, i) => (u.odometer - ups[i].odometer) / u.litres);
  return (
    <>
      <div><h2>Layer 03</h2><h1>Vehicle stats</h1></div>
      <Card><span className="mut">Driving score</span><span className="big">{score}<span className="unit"> /100</span></span><Bar pct={score} />
        <span className="mut">Better than {percentileNearby(score)}% of drivers nearby (benchmark is illustrative until real fleet data).</span></Card>
      <div className="grid2">
        <Card><span className="mut">{ev ? "Efficiency" : "Mileage"}</span><span className="big">{eff ? eff.toFixed(1) : "—"}<span className="unit"> {ev ? "km/kWh" : "km/l"}</span></span></Card>
        <Card><span className="mut">Cost per km</span><span className="big">{cpk ? "₹" + cpk.toFixed(1) : "—"}</span></Card>
        <Card><span className="mut">{ev ? "Charge sessions" : "Fuel-ups"}</span><span className="big">{ev ? ch.length : ups.length}</span></Card>
        <Card><span className="mut">Energy spend</span><span className="big">{inr(totalSpend)}</span></Card>
      </div>
      {!ev && <Card><span className="mut">Mileage per fill-up (km/l)</span><Spark data={effSeries} /></Card>}
      {ev && v.batteryKwh && <Card><b>Battery health</b><span className="mut">Estimated from OBD capacity readings (demo value).</span><span className="big">94<span className="unit">% SoH</span></span><Bar pct={94} /></Card>}
      <Card><b>Log {ev ? "charge" : "fill-up"}</b><form onSubmit={add}>
        <div className="grid2"><input placeholder={ev ? "kWh" : "Litres"} inputMode="decimal" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
          <input placeholder="Cost ₹" inputMode="decimal" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} /></div>
        <input placeholder="Odometer" inputMode="numeric" value={form.odo} onChange={(e) => setForm({ ...form, odo: e.target.value })} /><button>Save</button></form></Card>
      <h2>Recent trips</h2>
      <div className="list">{trips.map((t) => <div className="item" key={t.id}><div className="row"><b>{t.km} km · {t.mins} min</b><span className="mut">{t.date}</span></div>
        <span className="mut">{t.hardBrakes} hard brakes · {t.hardAccels} hard accels · {t.overspeedPct}% overspeed</span></div>)}</div>
    </>
  );
}
