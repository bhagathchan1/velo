import { useState } from "react";
import { uid, useStore } from "../lib/store";
import { Card } from "../components/ui";

export default function Social() {
  const { s, set } = useStore();
  const [r, setR] = useState({ target: "", rating: 5, text: "" });
  const post = (e: React.FormEvent) => { e.preventDefault(); if (!r.target || !r.text) return;
    set((x) => ({ ...x, reviews: [{ id: uid(), author: "You", target: r.target, rating: r.rating, text: r.text, date: new Date().toISOString().slice(0, 10) }, ...x.reviews] })); setR({ target: "", rating: 5, text: "" }); };
  const like = (id: string) => set((x) => ({ ...x, likedGuides: x.likedGuides.includes(id) ? x.likedGuides.filter((g) => g !== id) : [...x.likedGuides, id] }));
  return (
    <>
      <div><h2>Layer 05</h2><h1>Community</h1></div>
      <h2>Route guides</h2>
      <div className="list">{s.guides.map((g) => <div className="item" key={g.id}><div className="row"><b>{g.title}</b><span className="pill">{g.vibe}</span></div>
        <span className="mut">by {g.author} · {g.km} km · {Math.floor(g.mins / 60)}h {g.mins % 60}m</span><span>{g.notes}</span>
        <button className={s.likedGuides.includes(g.id) ? "sm" : "ghost sm"} style={{ justifySelf: "start" }} onClick={() => like(g.id)}>♥ {g.likes + (s.likedGuides.includes(g.id) ? 1 : 0)}</button></div>)}</div>
      <h2>Reviews & ratings</h2>
      <Card><form onSubmit={post}>
        <input placeholder="What are you reviewing? (car, charger, workshop)" value={r.target} onChange={(e) => setR({ ...r, target: e.target.value })} />
        <select value={r.rating} onChange={(e) => setR({ ...r, rating: +e.target.value })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)}</option>)}</select>
        <textarea rows={2} placeholder="Your experience" value={r.text} onChange={(e) => setR({ ...r, text: e.target.value })} /><button>Post review</button></form></Card>
      <div className="list">{s.reviews.map((x) => <div className="item" key={x.id}><div className="row"><b>{x.target}</b><span className="warn">{"★".repeat(x.rating)}</span></div>
        <span>{x.text}</span><span className="mut">{x.author} · {x.date}</span></div>)}</div>
    </>
  );
}
