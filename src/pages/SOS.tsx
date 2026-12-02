import { useState } from "react";
import { useStore } from "../lib/store";
import { Card } from "../components/ui";

export default function SOS() {
  const { s, vehicle: v } = useStore(); const [msg, setMsg] = useState("");
  const ins = s.docs.find((d) => d.vehicleId === v.id && d.type === "insurance");
  const share = () => navigator.geolocation?.getCurrentPosition((p) => setMsg(`I need roadside help. ${v.make} ${v.model} ${v.plate}. Location: https://maps.google.com/?q=${p.coords.latitude},${p.coords.longitude}`), () => setMsg(`I need roadside help. ${v.make} ${v.model} ${v.plate}. (Location unavailable)`));
  return (<><div><h2>Layer 4 · Protect</h2><h1>Roadside & emergency</h1></div>
    <Card><b>{v.make} {v.model} · {v.plate}</b><span className="mut">Insurer: {ins?.issuer ?? "Not on file"} {ins?.expires ? `· valid till ${ins.expires}` : ""}</span>
      <div className="grid2"><a className="card link" href="tel:112">🚨 Emergency 112</a><a className="card link" href="tel:1033">🛣️ Highway helpline 1033</a><a className="card link" href="tel:108">🚑 Ambulance 108</a><a className="card link" href="tel:1800">☎️ Insurer claims</a></div></Card>
    <Card><b>Share my location & vehicle</b><button onClick={share}>Generate help message</button>{msg && <><textarea rows={3} readOnly value={msg} /><button className="ghost" onClick={() => navigator.clipboard?.writeText(msg)}>Copy</button></>}</Card>
    <Card><b>Breakdown checklist</b>{["Hazard lights on, move to the shoulder", "Everyone out on the side away from traffic", "Place reflective triangle 50 m behind", "Photograph the scene for the claim", "Call roadside assistance / insurer", "Don't accept unverified towing quotes"].map((x) => <span key={x}>☐ {x}</span>)}</Card></>);
}
