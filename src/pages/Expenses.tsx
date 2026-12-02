import { useState } from "react";
import { uid, useStore } from "../lib/store";
import { inr } from "../lib/analytics";
import type { ExpCat } from "../lib/types";
import { Card } from "../components/ui";

const COL: Record<ExpCat, string> = { fuel: "#fbbf24", charging: "#34d399", service: "#60a5fa", insurance: "#a78bfa", toll: "#f472b6", parking: "#fb923c", accessory: "#2dd4bf", fine: "#f87171", other: "#8b97b3" };
export default function Expenses() {
  const { s, set, vehicle: v } = useStore();
  const all = s.expenses.filter((e) => e.vehicleId === v.id);
  const [cat, setCat] = useState<"all" | ExpCat>("all");
  const rows = all.filter((e) => cat === "all" || e.category === cat).sort((a, b) => b.date.localeCompare(a.date));
  const by = (Object.keys(COL) as ExpCat[]).map((c) => ({ c, v: all.filter((e) => e.category === c).reduce((a, e) => a + e.amount, 0) })).filter((x) => x.v > 0);
  const total = by.reduce((a, x) => a + x.v, 0);
  const months: { k: string; v: number }[] = [];
  for (let i = 5; i >= 0; i--) { const d = new Date(); d.setMonth(d.getMonth() - i); const k = d.toISOString().slice(0, 7);
    months.push({ k, v: all.filter((e) => e.date.startsWith(k)).reduce((a, e) => a + e.amount, 0) }); }
  const mx = Math.max(1, ...months.map((m) => m.v));
  const [f, setF] = useState({ category: "toll" as ExpCat, amount: "", note: "" });
  const add = (e: React.FormEvent) => { e.preventDefault(); if (!+f.amount) return;
    set((x) => ({ ...x, expenses: [...x.expenses, { id: uid(), vehicleId: v.id, date: new Date().toISOString().slice(0, 10), category: f.category, amount: +f.amount, note: f.note }] })); setF({ ...f, amount: "", note: "" }); };
  const km = Math.max(1, v.odometer - (all.length ? v.odometer - 9000 : v.odometer));
  return (
    <>
      <div><h2>Layers 03 & 05</h2><h1>Expenses & transactions</h1></div>
      <Card><span className="mut">Total spend (last ~6 months)</span><span className="big">{inr(total)}</span><span className="mut">≈ {inr(total / km)} per km (on ~{km.toLocaleString()} km)</span>
        <div className="seg">{by.map((x) => <i key={x.c} style={{ width: `${(x.v / total) * 100}%`, background: COL[x.c] }} />)}</div>
        <div className="cols">{by.sort((a, b) => b.v - a.v).map((x) => <div key={x.c} className="row"><span><span style={{ color: COL[x.c] }}>●</span> {x.c}</span><span>{inr(x.v)} <span className="mut">· {Math.round((x.v / total) * 100)}%</span></span></div>)}</div></Card>
      <Card><b>Monthly spend</b><div className="bars">{months.map((m) => <div key={m.k}><span>{m.v ? Math.round(m.v / 100) / 10 + "k" : ""}</span><i style={{ height: `${(m.v / mx) * 80}px` }} />{m.k.slice(5)}</div>)}</div></Card>
      <Card><b>Add transaction (toll, parking, fuel…)</b><form onSubmit={add}><div className="grid2">
        <select value={f.category} onChange={(e) => setF({ ...f, category: e.target.value as ExpCat })}>{Object.keys(COL).map((c) => <option key={c}>{c}</option>)}</select>
        <input placeholder="₹ amount" inputMode="decimal" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></div>
        <input placeholder="Note" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} /><button>Add</button></form></Card>
      <div className="tabs"><button className={cat === "all" ? "on" : ""} onClick={() => setCat("all")}>All</button>{by.map((x) => <button key={x.c} className={cat === x.c ? "on" : ""} onClick={() => setCat(x.c)}>{x.c}</button>)}</div>
      <div className="list">{rows.slice(0, 40).map((e) => <div className="item" key={e.id}><div className="row"><b>{e.note || e.category}</b><span>{inr(e.amount)}</span></div><span className="mut">{e.date} · {e.category}</span></div>)}</div>
    </>
  );
}
