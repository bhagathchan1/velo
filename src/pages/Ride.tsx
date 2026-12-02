import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { uid, useStore } from "../lib/store";
import { addMins, durationMins, fairLabel, fareBreakdown, fmtDate, seatsLeft } from "../lib/carpool";
import { inr } from "../lib/analytics";
import { Badges, PersonRow, useDirectory } from "../components/CarpoolBits";
import { Card, Pill } from "../components/ui";

export default function Ride() {
  const { id } = useParams(); const { s, set } = useStore(); const dir = useDirectory();
  const r = s.rides.find((x) => x.id === id);
  const [seats, setSeats] = useState(1); const [msg, setMsg] = useState(""); const [copied, setCopied] = useState(false);
  if (!r) return <Card><b>Ride not found</b><Link className="link" to="/carpool">Back to carpool</Link></Card>;
  const p = dir(r.driverId); const mine = r.driverId === "me"; const left = seatsLeft(r, s.requests);
  const fb = fareBreakdown(r.km, r.fuel, r.seats); const fl = fairLabel(r.price, fb.perSeat); const dur = durationMins(r.km);
  const req = s.requests.find((q) => q.rideId === r.id && q.userId === "me");
  const rv = s.pReviews.filter((x) => x.aboutId === r.driverId && x.role === "driver").slice(0, 3);
  const send = (e: React.FormEvent) => { e.preventDefault(); set((x) => ({ ...x, requests: [...x.requests, { id: uid(), rideId: r.id, userId: "me", seats, status: "pending", message: msg || "Hi, I'd like to join.", reviewed: false }] })); };
  const share = () => { const t = `Velo carpool: ${r.from} → ${r.to}, ${fmtDate(r.date)} ${r.time}. Driver ${p.name}, ${r.vehicle} ${r.plate}. Pickup: ${r.pickup}.`; navigator.clipboard?.writeText(t); setCopied(true); setTimeout(() => setCopied(false), 1800); };
  const checks: [boolean, string][] = [[p.verified.id, "Government ID verified"], [p.verified.vehicle, "Vehicle registration verified via Velo"], [p.verified.insurance, "Valid insurance on file"], [p.count >= 5, "5+ reviews from real riders"], [fl.ok, "Fare within cost-share limit"]];
  return (
    <>
      <div><h2>{fmtDate(r.date)}</h2><h1>{r.from} → {r.to}</h1></div>
      {!fl.ok && <div className="warnbox"><b>Fare is {fl.pct}% above the fair cost-share</b><span className="mut">Fair max is {inr(fb.perSeat)} per seat. Ask the driver to explain, or pick another ride.</span></div>}
      <Card><div className="timeline">
        <span className="t">{r.time}</span><div><b>{r.from}</b><div className="mut">{r.pickup}</div></div>
        <span className="line" /><span className="mut" style={{ gridColumn: 2 }}>{r.km} km · ~{Math.floor(dur / 60)}h {dur % 60}m incl. breaks (estimate)</span>
        <span className="t">{addMins(r.time, dur)}</span><div><b>{r.to}</b><div className="mut">{r.drop}</div></div></div></Card>
      <Card><div className="row"><div><span className="big">{inr(r.price)}</span><span className="unit"> per seat</span></div><Pill tone={left ? "ok" : "overdue"}>{left} of {r.seats} seats left</Pill></div>
        <div className="item"><b>How the fare is calculated</b><span className="mut">{inr(fb.energy)} {r.fuel === "ev" ? "charging" : "fuel"} + {inr(fb.toll)} tolls = {inr(fb.total)} ÷ {fb.people} people = <b>{inr(fb.perSeat)}</b> max per seat. Carpool fares only share costs; the driver doesn't profit.</span></div></Card>
      <h2>Your driver</h2>
      <Card><PersonRow id={r.driverId} /><Badges v={p.verified} women={r.women} />
        <div className="grid2"><div className="item"><b>{p.response}%</b><span className="mut">response rate</span></div><div className="item"><b>Since {p.since}</b><span className="mut">member</span></div></div></Card>
      <Card><b>Why you can trust this ride</b>{checks.map(([ok, t]) => <span key={t} className={ok ? "ok" : "mut"}>{ok ? "✓" : "○"} {t}</span>)}</Card>
      <Card><b>The car</b><span>{r.vehicle} · <b>{r.plate}</b></span>{p.verified.vehicle ? <span className="ok">✓ Plate matches the registration certificate verified in Velo. Confirm it at pickup.</span> : <span className="warn">Vehicle registration not verified. Check the plate and RC at pickup.</span>}
        <div className="chips">{[[r.music, "Music OK"], [r.pets, "Pets OK"], [r.smoking, "Smoking OK"], [!r.smoking, "No smoking"], [r.women, "Women only"]].filter(([a]) => a).map(([, l]) => <span key={String(l)} className="pill">{String(l)}</span>)}</div>
        {r.note && <span>“{r.note}”</span>}</Card>
      <h2>What riders say</h2>
      {rv.length === 0 && <span className="mut">No reviews yet. Be the first, but consider a verified driver for your first carpool.</span>}
      <div className="list">{rv.map((x) => <div className="item" key={x.id}><div className="row"><b>{x.author}</b><span className="warn">{"★".repeat(x.rating)}</span></div><span>{x.text}</span>
        <div className="badges">{x.tags.map((t) => <span className="badge" key={t}>{t}</span>)}</div></div>)}</div>
      <Link className="link" to={`/person/${r.driverId}`}>See all reviews & profile →</Link>
      {!mine && r.status === "open" && (req ? <Card><b>Your request: {req.status}</b><span className="mut">{req.seats} seat(s) · {inr(req.seats * r.price)} paid to the driver at pickup. Never pay in advance.</span></Card>
        : left > 0 && <Card><b>Request to join</b><form onSubmit={send}><label>Seats<select value={seats} onChange={(e) => setSeats(+e.target.value)}>{Array.from({ length: left }, (_, i) => i + 1).map((n) => <option key={n}>{n}</option>)}</select></label>
          <textarea rows={2} placeholder="Introduce yourself briefly" value={msg} onChange={(e) => setMsg(e.target.value)} /><button>Request {seats} seat{seats > 1 ? "s" : ""} · {inr(seats * r.price)}</button></form></Card>)}
      {mine && <Card><b>This is your ride</b><span className="mut">Manage requests in My trips.</span><Link className="link" to="/carpool">Open carpool →</Link></Card>}
      <Card><b>Stay safe</b><span className="mut">Pay at pickup only, not in advance. Match the plate and driver. Share trip details with someone you trust.</span>
        <div className="grid2"><button className="ghost" onClick={share}>{copied ? "Copied ✓" : "Share trip details"}</button><Link to="/sos" className="card link" style={{ textAlign: "center", padding: 10 }}>Emergency / SOS</Link></div></Card>
    </>
  );
}
