import { useState } from "react";
import { PARTS } from "../lib/data";
import { inr } from "../lib/analytics";
import { Card } from "../components/ui";

export default function Parts() {
  const [q, setQ] = useState(""); const [quote, setQuote] = useState("");
  const hit = PARTS.find((p) => p.sku.toLowerCase() === q.trim().toLowerCase());
  const filtered = PARTS.filter((p) => !q || p.sku.toLowerCase().includes(q.toLowerCase()) || p.name.toLowerCase().includes(q.toLowerCase()));
  const m = Number(quote); const over = hit && m > 0 ? Math.round(((m - hit.mrp) / hit.mrp) * 100) : null;
  return (
    <>
      <div><h2>Layer 03 · SKU-level authenticity</h2><h1>Parts checker</h1></div>
      <Card><input placeholder="Enter part SKU or name, e.g. HON-15400-PLM" value={q} onChange={(e) => setQ(e.target.value)} />
        {hit && <><b className={hit.genuine ? "ok" : "bad"}>{hit.genuine ? "✓ Genuine part" : "⚠ Flagged: counterfeit risk"}</b><span>{hit.name} · {hit.brand} · fits {hit.fits}</span><span className="mut">Reference MRP {inr(hit.mrp)}</span>
          <input placeholder="Workshop quote ₹ (optional)" inputMode="numeric" value={quote} onChange={(e) => setQuote(e.target.value)} />
          {over !== null && <span className={over > 15 ? "bad" : "ok"}>{over > 15 ? `Quote is ${over}% above MRP — negotiate or get a second quote` : "Quote is within a fair range"}</span>}</>}
        {q && !hit && <span className="mut">No exact SKU match. Pick from the catalogue below.</span>}</Card>
      <div className="list">{filtered.map((p) => <div key={p.sku} className="item" onClick={() => setQ(p.sku)} style={{ cursor: "pointer" }}><div className="row"><b>{p.name}</b><span>{inr(p.mrp)}</span></div><span className="mut">{p.sku} · {p.brand} · {p.fits}</span>{!p.genuine && <span className="bad">Flagged as counterfeit</span>}</div>)}</div>
    </>
  );
}
