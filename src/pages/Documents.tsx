import { useState } from "react";
import { uid, useStore } from "../lib/store";
import { daysUntil, inr } from "../lib/analytics";
import type { DocType } from "../lib/types";
import { Card, Pill } from "../components/ui";

const ICON: Record<DocType, string> = { insurance: "🛡️", puc: "🌫️", rc: "🪪", service: "🔧", purchase: "🧾", warranty: "✅", other: "📎" };
export default function Documents() {
  const { s, set, vehicle: v } = useStore();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ type: "insurance" as DocType, title: "", issuer: "", issued: new Date().toISOString().slice(0, 10), expires: "" });
  const docs = s.docs.filter((d) => d.vehicleId === v.id);
  const svc = s.service.filter((x) => x.vehicleId === v.id).sort((a, b) => b.date.localeCompare(a.date));
  const add = (e: React.FormEvent) => { e.preventDefault(); if (!f.title) return;
    set((x) => ({ ...x, docs: [...x.docs, { id: uid(), vehicleId: v.id, ...f, expires: f.expires || undefined }] })); setOpen(false); setF({ ...f, title: "", issuer: "", expires: "" }); };
  const [sv, setSv] = useState({ workshop: "", items: "", cost: "", sku: "" });
  const addSvc = (e: React.FormEvent) => { e.preventDefault(); if (!sv.workshop) return;
    set((x) => ({ ...x, service: [...x.service, { id: uid(), vehicleId: v.id, date: new Date().toISOString().slice(0, 10), odometer: v.odometer, workshop: sv.workshop, items: sv.items, cost: +sv.cost || 0, partSku: sv.sku || undefined }] }));
    setSv({ workshop: "", items: "", cost: "", sku: "" }); };
  return (
    <>
      <div><h2>Layer 02</h2><h1>Document center</h1></div>
      <div className="list">
        {docs.map((d) => { const left = d.expires ? daysUntil(d.expires) : null; const tone = left === null ? "ok" : left < 0 ? "overdue" : left < 30 ? "soon" : "ok";
          return (<div className="item" key={d.id}><div className="row"><b>{ICON[d.type]} {d.title}</b>{left !== null && <Pill tone={tone}>{left < 0 ? "expired" : `${left}d left`}</Pill>}</div>
            <span className="mut">{d.issuer} · issued {d.issued}{d.expires ? ` · expires ${d.expires}` : ""}{d.amount ? ` · ${inr(d.amount)}` : ""}</span>
            <button className="ghost sm" style={{ justifySelf: "start" }} onClick={() => set((x) => ({ ...x, docs: x.docs.filter((q) => q.id !== d.id) }))}>Remove</button></div>); })}
      </div>
      {open ? (
        <Card><form onSubmit={add}>
          <label>Type<select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value as DocType })}>{Object.keys(ICON).map((k) => <option key={k}>{k}</option>)}</select></label>
          <label>Title<input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></label>
          <label>Issuer<input value={f.issuer} onChange={(e) => setF({ ...f, issuer: e.target.value })} /></label>
          <label>Issued<input type="date" value={f.issued} onChange={(e) => setF({ ...f, issued: e.target.value })} /></label>
          <label>Expires (optional)<input type="date" value={f.expires} onChange={(e) => setF({ ...f, expires: e.target.value })} /></label>
          <button>Save document</button></form></Card>
      ) : <button onClick={() => setOpen(true)}>+ Add document</button>}
      <h2>Service history</h2>
      <div className="list">{svc.map((x) => <div className="item" key={x.id}><div className="row"><b>{x.workshop}</b><span>{inr(x.cost)}</span></div>
        <span className="mut">{x.date} · {x.odometer.toLocaleString()} km</span><span>{x.items}</span>
        {x.partSku && <span className="ok">✓ Part SKU {x.partSku} · verified genuine</span>}</div>)}</div>
      <Card><b>Log a service</b><form onSubmit={addSvc}>
        <input placeholder="Workshop" value={sv.workshop} onChange={(e) => setSv({ ...sv, workshop: e.target.value })} />
        <input placeholder="Work done" value={sv.items} onChange={(e) => setSv({ ...sv, items: e.target.value })} />
        <div className="grid2"><input placeholder="Cost ₹" inputMode="numeric" value={sv.cost} onChange={(e) => setSv({ ...sv, cost: e.target.value })} />
          <input placeholder="Part SKU (optional)" value={sv.sku} onChange={(e) => setSv({ ...sv, sku: e.target.value })} /></div>
        <button>Save service</button></form></Card>
    </>
  );
}
