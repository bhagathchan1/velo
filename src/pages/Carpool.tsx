import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { uid, useStore } from "../lib/store";
import { CITIES, addMins, durationMins, fairLabel, fareBreakdown, fmtDate, roadKm, seatsLeft } from "../lib/carpool";
import { inr } from "../lib/analytics";
import { Badges, PersonRow, useDirectory } from "../components/CarpoolBits";
import ReviewForm from "../components/ReviewForm";
import { Card, Pill } from "../components/ui";

const cities = Object.keys(CITIES);
const today = () => new Date().toISOString().slice(0, 10);

function Find() {
  const { s } = useStore(); const dir = useDirectory();
  const [f, setF] = useState({ from: "", to: "", date: "", women: false, verified: false, sort: "time" });
  const list = s.rides.filter((r) => r.status === "open" && r.date >= today() && r.driverId !== "me" && (!f.from || r.from === f.from) && (!f.to || r.to === f.to) && (!f.date || r.date === f.date)
    && (!f.women || r.women) && (!f.verified || dir(r.driverId).verified.id))
    .sort((a, b) => (f.sort === "price" ? a.price - b.price : f.sort === "rating" ? dir(b.driverId).score - dir(a.driverId).score : (a.date + a.time).localeCompare(b.date + b.time)));
  return (
    <>
      <Card>
        <div className="grid2"><label>From<select value={f.from} onChange={(e) => setF({ ...f, from: e.target.value })}><option value="">Anywhere</option>{cities.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label>To<select value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })}><option value="">Anywhere</option>{cities.map((c) => <option key={c}>{c}</option>)}</select></label></div>
        <div className="grid2"><label>Date<input type="date" min={today()} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></label>
          <label>Sort by<select value={f.sort} onChange={(e) => setF({ ...f, sort: e.target.value })}><option value="time">Earliest</option><option value="price">Lowest price</option><option value="rating">Most trusted</option></select></label></div>
        <div className="row" style={{ justifyContent: "flex-start", gap: 18, flexWrap: "wrap" }}>
          <label><span><input type="checkbox" style={{ width: "auto" }} checked={f.verified} onChange={(e) => setF({ ...f, verified: e.target.checked })} /> ID-verified only</span></label>
          <label><span><input type="checkbox" style={{ width: "auto" }} checked={f.women} onChange={(e) => setF({ ...f, women: e.target.checked })} /> Women-only</span></label></div>
      </Card>
      <span className="mut">{list.length} ride{list.length === 1 ? "" : "s"} found</span>
      {list.map((r) => { const p = dir(r.driverId); const fair = fareBreakdown(r.km, r.fuel, r.seats).perSeat; const fl = fairLabel(r.price, fair); const dur = durationMins(r.km); const left = seatsLeft(r, s.requests);
        return (
          <Link key={r.id} to={`/ride/${r.id}`} className="card" style={{ gap: 12 }}>
            <div className="row"><span className="mut">{fmtDate(r.date)} · {r.km} km</span>{!fl.ok ? <Pill tone="overdue">{fl.pct}% above fair share</Pill> : <Pill tone="ok">Fair fare ✓</Pill>}</div>
            <div className="row"><div><b style={{ fontSize: 20 }}>{r.time}</b> <span className="mut">{r.from}</span></div><span className="mut">~{Math.floor(dur / 60)}h {dur % 60}m</span><div style={{ textAlign: "right" }}><b style={{ fontSize: 20 }}>{addMins(r.time, dur)}</b> <span className="mut">{r.to}</span></div></div>
            <PersonRow id={r.driverId} to={false} />
            <Badges v={p.verified} women={r.women} />
            <div className="row"><span className="mut">{left} seat{left === 1 ? "" : "s"} left · {r.vehicle}</span><span className="big" style={{ fontSize: 24 }}>{inr(r.price)}<span className="unit"> /seat</span></span></div>
          </Link>); })}
      {list.length === 0 && <Card><span className="mut">No rides match yet. Offer one and let others join you.</span></Card>}
    </>
  );
}

function Offer() {
  const { s, set, vehicle: v } = useStore(); const nav = useNavigate(); const dir = useDirectory(); const me = dir("me");
  const [f, setF] = useState({ from: "Ahmedabad", to: "Mumbai", date: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), time: "06:00", seats: 3, price: "", pickup: "", drop: "", women: false, smoking: false, pets: false, music: true, note: "" });
  const km = f.from === f.to ? 0 : roadKm(f.from, f.to); const fb = fareBreakdown(km, v.fuel, f.seats); const price = f.price === "" ? fb.perSeat : +f.price;
  const [err, setErr] = useState(""); const dur = durationMins(km);
  const submit = (e: React.FormEvent) => { e.preventDefault(); setErr("");
    if (f.from === f.to) return setErr("Pick two different cities.");
    if (!me.verified.insurance) return setErr("Your insurance is expired or missing in Velo documents. Renew it first so passengers are covered.");
    if (price > fb.perSeat) return setErr(`Carpool fares are cost-sharing. Max is ${inr(fb.perSeat)} per seat for this trip.`);
    if (!f.pickup) return setErr("Add an exact pickup point. Passengers trust clear meeting spots.");
    const id = uid();
    set((x) => ({ ...x, rides: [{ id, driverId: "me", from: f.from, to: f.to, date: f.date, time: f.time, seats: f.seats, price, pickup: f.pickup, drop: f.drop || f.to, vehicle: `${v.make} ${v.model}`, plate: v.plate, fuel: v.fuel, km, women: f.women, smoking: f.smoking, pets: f.pets, music: f.music, note: f.note, status: "open" }, ...x.rides] }));
    nav(`/ride/${id}`); };
  return (
    <form onSubmit={submit} style={{ gap: 14 }}>
      <Card><b>I'm going…</b>
        <div className="grid2"><label>From<select value={f.from} onChange={(e) => setF({ ...f, from: e.target.value })}>{cities.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label>To<select value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })}>{cities.map((c) => <option key={c}>{c}</option>)}</select></label></div>
        <div className="grid2"><label>Date<input type="date" min={today()} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></label><label>Departure time<input type="time" value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} /></label></div>
        <label>Pickup point (exact)<input placeholder="e.g. Iscon Cross Roads, near Gate 2" value={f.pickup} onChange={(e) => setF({ ...f, pickup: e.target.value })} /></label>
        <label>Drop point<input placeholder="Optional" value={f.drop} onChange={(e) => setF({ ...f, drop: e.target.value })} /></label>
        {km > 0 && <span className="mut">{km} km · est. {Math.floor(dur / 60)}h {dur % 60}m · arrive ~{addMins(f.time, dur)} (shown to passengers)</span>}</Card>
      <Card><b>Seats & fare</b>
        <div className="grid2"><label>Seats available<select value={f.seats} onChange={(e) => setF({ ...f, seats: +e.target.value })}>{[1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}</select></label>
          <label>Price per seat ₹<input inputMode="numeric" placeholder={String(fb.perSeat)} value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} /></label></div>
        <div className={price > fb.perSeat ? "warnbox" : "okbox"}><b>{price > fb.perSeat ? `Above cost-share (max ${inr(fb.perSeat)})` : `Fair fare ✓ (max ${inr(fb.perSeat)})`}</b>
          <span className="mut">{inr(fb.energy)} {v.fuel === "ev" ? "charging" : "fuel"} + {inr(fb.toll)} tolls = {inr(fb.total)} ÷ {fb.people} people (you + {f.seats})</span></div></Card>
      <Card><b>Preferences</b><div className="chips">
        {([["women", "Women-only"], ["smoking", "Smoking OK"], ["pets", "Pets OK"], ["music", "Music OK"]] as const).map(([k, l]) => <button type="button" key={k} className={f[k] ? "on" : ""} onClick={() => setF({ ...f, [k]: !f[k] })}>{l}</button>)}</div>
        <textarea rows={2} placeholder="Note for passengers: stops, luggage, reason for the trip…" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} /></Card>
      <Card><b>Trust checklist (from Velo)</b><Badges v={me.verified} />
        {!me.verified.id && <span className="mut">Verify your ID on your <Link className="link" to="/person/me">profile</Link> to get 3× more joins.</span>}
        {!me.verified.insurance && <span className="bad">No valid insurance found in your documents.</span>}
        <span className="mut">Vehicle: {v.make} {v.model} · {v.plate} (auto-attached from your garage)</span></Card>
      {err && <span className="bad">{err}</span>}
      <button>Post my ride</button>
    </form>
  );
}

function Trips() {
  const { s, set } = useStore(); const dir = useDirectory();
  const [rev, setRev] = useState<string | null>(null);
  const mineRides = s.rides.filter((r) => r.driverId === "me");
  const joined = s.requests.filter((q) => q.userId === "me");
  const setReq = (id: string, status: "accepted" | "declined") => set((x) => ({ ...x, requests: x.requests.map((q) => (q.id === id ? { ...q, status } : q)) }));
  const complete = (rid: string) => set((x) => ({ ...x, rides: x.rides.map((r) => (r.id === rid ? { ...r, status: "completed" } : r)), requests: x.requests.map((q) => (q.rideId === rid && q.status === "accepted" ? { ...q, status: "completed" } : q)) }));
  const reviewed = (rideId: string, aboutId: string) => s.pReviews.some((r) => r.author === "You" && r.rideId === rideId && r.aboutId === aboutId);
  return (
    <>
      <h2>Rides I'm offering</h2>
      {mineRides.length === 0 && <span className="mut">You haven't posted a ride yet.</span>}
      {mineRides.map((r) => { const reqs = s.requests.filter((q) => q.rideId === r.id); const left = seatsLeft(r, s.requests);
        return (<Card key={r.id}><div className="row"><Link to={`/ride/${r.id}`} className="link"><b>{r.from} → {r.to}</b></Link><Pill tone={r.status === "completed" ? "ok" : "soon"}>{r.status}</Pill></div>
          <span className="mut">{fmtDate(r.date)} · {r.time} · {left}/{r.seats} seats open · {inr(r.price)}/seat</span>
          {reqs.map((q) => { const p = dir(q.userId); return (<div className="item" key={q.id}><PersonRow id={q.userId} />
            <span>“{q.message}” · {q.seats} seat{q.seats > 1 ? "s" : ""}</span>
            {q.status === "pending" && <div className="row" style={{ justifyContent: "flex-start" }}><button className="sm" onClick={() => setReq(q.id, "accepted")}>Accept</button><button className="ghost sm" onClick={() => setReq(q.id, "declined")}>Decline</button></div>}
            {q.status !== "pending" && <span className={q.status === "declined" ? "bad" : "ok"}>{q.status}</span>}
            {q.status === "completed" && (reviewed(r.id, q.userId) ? <span className="mut">You reviewed {p.name}</span> : rev === q.id ? <ReviewForm aboutId={q.userId} aboutName={p.name} rideId={r.id} role="passenger" onDone={() => setRev(null)} /> : <button className="ghost sm" style={{ justifySelf: "start" }} onClick={() => setRev(q.id)}>Review passenger</button>)}</div>); })}
          {r.status === "open" && <button className="ghost sm" style={{ justifySelf: "start" }} onClick={() => complete(r.id)}>Mark ride completed</button>}</Card>); })}
      <h2>Rides I've joined</h2>
      {joined.length === 0 && <span className="mut">Nothing booked. Find a ride to join.</span>}
      {joined.map((q) => { const r = s.rides.find((x) => x.id === q.rideId)!; const p = dir(r.driverId);
        return (<Card key={q.id}><div className="row"><Link to={`/ride/${r.id}`} className="link"><b>{r.from} → {r.to}</b></Link><Pill tone={q.status === "declined" ? "overdue" : q.status === "pending" ? "soon" : "ok"}>{q.status}</Pill></div>
          <span className="mut">{fmtDate(r.date)} · {r.time} · {q.seats} seat{q.seats > 1 ? "s" : ""} · {inr(r.price * q.seats)}</span><PersonRow id={r.driverId} />
          {q.status === "completed" && (reviewed(r.id, r.driverId) ? <span className="ok">Thanks for reviewing {p.name}</span> : rev === q.id ? <ReviewForm aboutId={r.driverId} aboutName={p.name} rideId={r.id} role="driver" onDone={() => setRev(null)} /> : <button className="sm" style={{ justifySelf: "start" }} onClick={() => setRev(q.id)}>Rate this ride</button>)}
          {q.status === "pending" && <button className="ghost sm" style={{ justifySelf: "start" }} onClick={() => set((x) => ({ ...x, requests: x.requests.filter((z) => z.id !== q.id) }))}>Cancel request</button>}</Card>); })}
    </>
  );
}

export default function Carpool() {
  const [tab, setTab] = useState<"find" | "offer" | "trips">("find");
  return (
    <>
      <div><h2>Intercity carpooling</h2><h1>Ride together, honestly</h1></div>
      <span className="mut">Verified drivers, cost-sharing fares and two-way reviews, so you know the ride is genuine before you go.</span>
      <div className="tabs">{([["find", "Find a ride"], ["offer", "I'm going — offer seats"], ["trips", "My trips"]] as const).map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>
      {tab === "find" && <Find />}{tab === "offer" && <Offer />}{tab === "trips" && <Trips />}
    </>
  );
}
