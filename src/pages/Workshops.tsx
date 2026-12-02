import { useState } from "react";
import { uid, useStore } from "../lib/store";
import { WORKSHOPS } from "../lib/data";
import { inr } from "../lib/analytics";
import { Card } from "../components/ui";

export default function Workshops() {
  const { s, set, vehicle: v } = useStore();
  const [type, setType] = useState("All"); const [sort, setSort] = useState("rating"); const [book, setBook] = useState<string | null>(null);
  const [f, setF] = useState({ date: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10), service: "Periodic service" });
  const list = WORKSHOPS.filter((w) => type === "All" || w.type === type).sort((a, b) => (sort === "rating" ? b.rating - a.rating : sort === "dist" ? a.km - b.km : a.labour - b.labour));
  const mine = s.bookings.filter((b) => b.vehicleId === v.id);
  const confirm_ = (wid: string, labour: number) => { set((x) => ({ ...x, bookings: [...x.bookings, { id: uid(), vehicleId: v.id, workshopId: wid, date: f.date, service: f.service, est: labour * 3 + 1500 }] })); setBook(null); };
  return (
    <>
      <div><h2>Layer 4 · Maintain & repair</h2><h1>Workshops</h1></div>
      {mine.length > 0 && <><h2>Your bookings</h2><div className="list">{mine.map((b) => { const w = WORKSHOPS.find((x) => x.id === b.workshopId)!; return <div className="item" key={b.id}><div className="row"><b>{w.name}</b><span className="pill ok">booked</span></div><span className="mut">{b.date} · {b.service} · est. {inr(b.est)}</span>
        <button className="ghost sm" style={{ justifySelf: "start" }} onClick={() => set((x) => ({ ...x, bookings: x.bookings.filter((q) => q.id !== b.id) }))}>Cancel</button></div>; })}</div></>}
      <div className="grid2"><select value={type} onChange={(e) => setType(e.target.value)}>{["All", "OEM", "Multi-brand", "EV specialist", "Tyre & battery"].map((t) => <option key={t}>{t}</option>)}</select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="rating">Top rated</option><option value="dist">Nearest</option><option value="price">Lowest labour</option></select></div>
      <div className="list">{list.map((w) => <div className="item" key={w.id}><div className="row"><b>{w.name}</b><span className="warn">★ {w.rating} <span className="mut">({w.reviews})</span></span></div>
        <span className="mut">{w.type} · {w.area} · {w.km} km · open {w.open} · labour {inr(w.labour)}/hr</span><span className="mut">{w.services.join(" · ")}</span>
        {book === w.id ? <form onSubmit={(e) => { e.preventDefault(); confirm_(w.id, w.labour); }}><input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
          <select value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })}>{w.services.map((x) => <option key={x}>{x}</option>)}</select><button>Confirm booking</button></form>
          : <button className="ghost sm" style={{ justifySelf: "start" }} onClick={() => setBook(w.id)}>Book a slot</button>}</div>)}</div>
      <Card><span className="mut">Workshop data is illustrative. A production version needs partner APIs for live slots and quotes.</span></Card>
    </>
  );
}
