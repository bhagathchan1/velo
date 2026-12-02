import { useState } from "react";
import { CARS } from "../lib/data";
import { inr } from "../lib/analytics";
import { Card } from "../components/ui";

const emi = (p: number, rate: number, yrs: number) => { const r = rate / 1200, n = yrs * 12; return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1); };
export default function Discover() {
  const [type, setType] = useState("All"); const [max, setMax] = useState(2500000);
  const [pick, setPick] = useState<string[]>([]);
  const [fin, setFin] = useState({ down: 20, rate: 9.2, yrs: 5 });
  const list = CARS.filter((c) => (type === "All" || c.type === type) && c.price <= max);
  const toggle = (id: string) => setPick((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id].slice(-3)));
  const sel = CARS.filter((c) => pick.includes(c.id));
  return (
    <>
      <div><h2>Layer 1 · Discover & acquire</h2><h1>Find your next car</h1></div>
      <Card><div className="tabs">{["All", "Hatchback", "Sedan", "SUV", "EV"].map((t) => <button key={t} className={type === t ? "on" : ""} onClick={() => setType(t)}>{t}</button>)}</div>
        <label>Budget up to {inr(max)}<input type="range" min={600000} max={2500000} step={50000} value={max} onChange={(e) => setMax(+e.target.value)} /></label></Card>
      <div className="list">{list.map((c) => <div className="item" key={c.id}><div className="row"><b>{c.name}</b><span>{inr(c.price)}</span></div>
        <span className="mut">{c.type} · {c.mileage} {c.unit} · {c.power} · {c.ncap}★ NCAP{c.range ? ` · ${c.range} km range` : ""}</span>
        <span className="ok">+ {c.pros}</span><span className="warn">− {c.cons}</span>
        <button className={pick.includes(c.id) ? "sm" : "ghost sm"} style={{ justifySelf: "start" }} onClick={() => toggle(c.id)}>{pick.includes(c.id) ? "✓ Comparing" : "Compare"}</button></div>)}
        {list.length === 0 && <span className="mut">No cars match. Raise the budget.</span>}</div>
      {sel.length >= 2 && <Card><b>Side-by-side</b>
        <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}><thead><tr><th></th>{sel.map((c) => <th key={c.id} style={{ textAlign: "left" }}>{c.name}</th>)}</tr></thead><tbody>
          {([["Price", (c: typeof sel[0]) => inr(c.price)], ["Mileage", (c) => `${c.mileage} ${c.unit}`], ["Power", (c) => c.power], ["Boot", (c) => c.boot + " L"], ["Safety", (c) => c.ncap + "★"], ["Seats", (c) => String(c.seats)], ["Fuel", (c) => c.fuel]] as [string, (c: typeof sel[0]) => string][]).map(([l, fn]) =>
            <tr key={l}><td className="mut" style={{ padding: "5px 6px 5px 0" }}>{l}</td>{sel.map((c) => <td key={c.id}>{fn(c)}</td>)}</tr>)}</tbody></table></div></Card>}
      <Card><b>EMI calculator</b>
        <div className="grid2"><label>Down payment %<input type="number" value={fin.down} onChange={(e) => setFin({ ...fin, down: +e.target.value })} /></label>
          <label>Rate % p.a.<input type="number" step="0.1" value={fin.rate} onChange={(e) => setFin({ ...fin, rate: +e.target.value })} /></label></div>
        <label>Tenure (years)<input type="number" value={fin.yrs} onChange={(e) => setFin({ ...fin, yrs: +e.target.value })} /></label>
        {(sel.length ? sel : list.slice(0, 1)).map((c) => { const p = c.price * (1 - fin.down / 100), m = emi(p, fin.rate, fin.yrs); return <div className="item" key={c.id}><div className="row"><b>{c.name}</b><b>{inr(m)}/mo</b></div><span className="mut">Loan {inr(p)} · total interest {inr(m * fin.yrs * 12 - p)}</span></div>; })}
        <span className="mut">Indicative only; actual lender terms vary.</span></Card>
    </>
  );
}
