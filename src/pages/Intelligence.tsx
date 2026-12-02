import { useState } from "react";
import { useStore } from "../lib/store";
import { suggestions } from "../lib/analytics";
import { CHARGERS } from "../lib/landscape";
import { Card, Pill } from "../components/ui";

export default function Intelligence() {
  const { s, vehicle: v } = useStore();
  const sug = suggestions(v, s.docs.filter((d) => d.vehicleId === v.id), s.service.filter((x) => x.vehicleId === v.id));
  const [q, setQ] = useState("");
  const [only, setOnly] = useState(false);
  const list = CHARGERS.filter((c) => (!only || c.status === "vacant"));
  const ask = q.toLowerCase();
  const answer = !ask ? "" : /oil|service/.test(ask) ? `Your manual suggests service every 10,000 km. You are at ${v.odometer.toLocaleString()} km.`
    : /tyre|tire|pressure/.test(ask) ? "Typical pressure is 32–35 psi; check the door-jamb label for your exact spec."
    : /battery/.test(ask) ? "Keep EV batteries 20–80% daily; for 12V batteries, test annually after year 3."
    : "I only search the manual rules built into this prototype. A production version would retrieve from the official owner's manual PDF.";
  return (
    <>
      <div><h2>Layer 04</h2><h1>Intelligence</h1></div>
      <h2>Suggestions from your run data</h2>
      <div className="list">{sug.map((x) => <div className="item" key={x.id}><div className="row"><b>{x.title}</b><Pill tone={x.urgency}>{x.urgency}</Pill></div>
        <span className="mut">{x.detail}</span><span className="mut">Source: {x.source}</span></div>)}</div>
      <Card><b>Ask your manual</b><input placeholder="e.g. when is my next oil change?" value={q} onChange={(e) => setQ(e.target.value)} />{answer && <span>{answer}</span>}</Card>
      <h2>EV chargers nearby</h2>
      <label><span><input type="checkbox" style={{ width: "auto" }} checked={only} onChange={(e) => setOnly(e.target.checked)} /> Vacant only</span></label>
      <div className="list">{list.map((c) => <div className="item" key={c.id}><div className="row"><b>{c.name}</b>
        <Pill tone={c.status === "vacant" ? "ok" : c.status === "occupied" ? "soon" : "bad"}>{c.status}</Pill></div>
        <span className="mut">{c.km} km · {c.kw} kW · ₹{c.price}/kWh</span>
        <a className="link" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name)}`}>Open in maps →</a></div>)}</div>
      <span className="mut">Charger status is sample data. Production would use OCPI/OCPP feeds from operators.</span>
    </>
  );
}
