import { useState } from "react";
import { uid, useStore } from "../lib/store";
import type { FuelType } from "../lib/types";
import { Card } from "../components/ui";
import Icon from "../components/Icon";
import { applyMode, getMode, type Mode } from "../lib/theme";

export default function Garage() {
  const { s, set, reset } = useStore();
  const [theme, setTheme] = useState<Mode>(getMode);
  const [f, setF] = useState({ make: "", model: "", year: "2022", plate: "", fuel: "petrol" as FuelType, odometer: "0", price: "0" });
  const add = (e: React.FormEvent) => { e.preventDefault(); if (!f.make || !f.model) return; const id = uid();
    set((x) => ({ ...x, activeId: id, vehicles: [...x.vehicles, { id, make: f.make, model: f.model, year: +f.year, plate: f.plate.toUpperCase(), fuel: f.fuel, odometer: +f.odometer, purchaseDate: "", purchasePrice: +f.price, color: "#f472b6" }] }));
    setF({ ...f, make: "", model: "", plate: "" }); };
  const exp = () => { const b = new Blob([JSON.stringify(s, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "velo-data.json"; a.click(); };
  const c = s.consent; const tog = (k: keyof typeof c) => set((x) => ({ ...x, consent: { ...x.consent, [k]: !x.consent[k] } }));
  return (
    <>
      <div><h2>Layer 02</h2><h1>Garage & consent</h1></div>
      <div className="list">{s.vehicles.map((v) => <div className="item" key={v.id}><div className="row"><b>{v.make} {v.model} {v.year}</b>
        <button className="ghost sm" onClick={() => set((x) => ({ ...x, activeId: v.id }))}>{s.activeId === v.id ? "Active" : "Switch"}</button></div>
        <span className="mut">{v.plate} · {v.fuel} · {v.odometer.toLocaleString()} km</span>
        {s.vehicles.length > 1 && <button className="ghost sm" style={{ justifySelf: "start" }} onClick={() => set((x) => { const vs = x.vehicles.filter((q) => q.id !== v.id); return { ...x, vehicles: vs, activeId: vs[0].id }; })}>Remove</button>}</div>)}</div>
      <Card><b>Add vehicle</b><form onSubmit={add}>
        <div className="grid2"><input placeholder="Make" value={f.make} onChange={(e) => setF({ ...f, make: e.target.value })} /><input placeholder="Model" value={f.model} onChange={(e) => setF({ ...f, model: e.target.value })} /></div>
        <div className="grid2"><input placeholder="Year" inputMode="numeric" value={f.year} onChange={(e) => setF({ ...f, year: e.target.value })} /><input placeholder="Plate" value={f.plate} onChange={(e) => setF({ ...f, plate: e.target.value })} /></div>
        <select value={f.fuel} onChange={(e) => setF({ ...f, fuel: e.target.value as FuelType })}>{["petrol", "diesel", "cng", "ev", "hybrid"].map((x) => <option key={x}>{x}</option>)}</select>
        <div className="grid2"><input placeholder="Odometer km" inputMode="numeric" value={f.odometer} onChange={(e) => setF({ ...f, odometer: e.target.value })} /><input placeholder="Purchase price ₹" inputMode="numeric" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} /></div>
        <button>Add to garage</button></form></Card>
      <h2>Appearance</h2>
      <div className="seg3">{(["system", "light", "dark"] as Mode[]).map((m) => <button key={m} className={theme === m ? "on" : ""} onClick={() => { setTheme(m); applyMode(m); }}><Icon name={m === "light" ? "sun" : m === "dark" ? "moon" : "auto"} size={16} />{m[0].toUpperCase() + m.slice(1)}</button>)}</div>
      <h2>Consent (you control your data)</h2>
      {([["obd", "Read vehicle data via OBD-II"], ["location", "Use location for chargers & trips"], ["share", "Share anonymised stats for benchmarks"]] as const).map(([k, l]) =>
        <label key={k} className="item"><span><input type="checkbox" style={{ width: "auto" }} checked={c[k]} onChange={() => tog(k)} /> {l}</span></label>)}
      <div className="grid2"><button className="ghost" onClick={exp}>Export my data</button><button className="ghost" onClick={() => confirm("Reset all data to demo?") && reset()}>Reset demo</button></div>
      <span className="mut">All data is stored only on this device (localStorage). OBD access is read-only.</span>
    </>
  );
}
