import { useParams } from "react-router-dom";
import { useStore } from "../lib/store";
import { Avatar, Badges, Score, useDirectory } from "../components/CarpoolBits";
import { trustLabel } from "../lib/carpool";
import { Card } from "../components/ui";

export default function Person() {
  const { id = "me" } = useParams(); const { s, set } = useStore(); const dir = useDirectory(); const p = dir(id);
  const rs = s.pReviews.filter((r) => r.aboutId === id); const l = trustLabel(p.score); const mine = id === "me";
  const tagCount: Record<string, number> = {}; rs.forEach((r) => r.tags.forEach((t) => (tagCount[t] = (tagCount[t] ?? 0) + 1)));
  const tags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]);
  const flip = (k: "phone" | "email" | "id") => set((x) => ({ ...x, people: x.people.map((q) => (q.id === "me" ? { ...q, verified: { ...q.verified, [k]: true } } : q)) }));
  return (
    <>
      <Card><div className="row" style={{ justifyContent: "flex-start", gap: 14 }}><Avatar name={p.name} color={p.color} size={64} />
        <div style={{ flex: 1 }}><h3>{p.name}</h3><span className="mut">Member since {p.since} · {p.rides} rides · {p.response}% response</span><div className="mut">{p.langs}</div></div>
        <div style={{ display: "grid", justifyItems: "center" }}><Score n={p.score} /><span className={`mut ${l.c}`} style={{ fontSize: 10 }}>{l.t}</span></div></div>
        <span>{p.bio}</span>
        <div className="row"><span className="big" style={{ fontSize: 28 }}>{p.count ? p.rating.toFixed(1) : "—"}<span className="unit"> ★ ({p.count} reviews)</span></span></div></Card>
      <Card><b>Verifications</b><Badges v={p.verified} />
        {mine && <><span className="mut">Vehicle and insurance are verified automatically from your Velo documents. Phone, email and ID would use OTP and DigiLocker in production; here they are demo buttons.</span>
          <div className="row" style={{ justifyContent: "flex-start", flexWrap: "wrap" }}>{(["phone", "email", "id"] as const).filter((k) => !p.verified[k]).map((k) => <button className="sm" key={k} onClick={() => flip(k)}>Verify {k === "id" ? "ID (DigiLocker)" : k}</button>)}</div></>}</Card>
      {tags.length > 0 && <Card><b>What people say about {mine ? "you" : p.name.split(" ")[0]}</b><div className="badges">{tags.map(([t, n]) => <span className="badge" key={t}>{t} · {n}</span>)}</div></Card>}
      <h2>Reviews</h2>
      {rs.length === 0 && <span className="mut">No reviews yet.</span>}
      <div className="list">{rs.map((r) => <div className="item" key={r.id}><div className="row"><b>{r.author} <span className="mut">· as {r.role === "driver" ? "rider rating driver" : "driver rating passenger"}</span></b><span className="warn">{"★".repeat(r.rating)}</span></div>
        <span>{r.text || "No comment"}</span><span className="mut">{r.date}</span></div>)}</div>
    </>
  );
}
