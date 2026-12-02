import { Link } from "react-router-dom";
import { useStore } from "../lib/store";
import { myVerified, ratingOf, trustLabel, trustScore, type Verified } from "../lib/carpool";

export function useDirectory() {
  const { s, vehicle } = useStore();
  return (id: string) => {
    const p = s.people.find((x) => x.id === id) ?? s.people[0];
    const verified = id === "me" ? myVerified(p.verified, s.docs, vehicle.id) : p.verified;
    const { rating, count } = ratingOf(p, s.pReviews);
    return { ...p, verified, rating, count, score: trustScore(verified, rating, count, p.rides) };
  };
}
export const Avatar = ({ name, color, size = 40 }: { name: string; color: string; size?: number }) =>
  <span className="avatar" style={{ background: color, width: size, height: size, fontSize: size * 0.4 }}>{name[0]}</span>;

export function Score({ n }: { n: number }) {
  const l = trustLabel(n); const c = l.c === "ok" ? "var(--ok)" : l.c === "soon" ? "var(--warn)" : "var(--bad)";
  return <span className="score" style={{ ["--p" as string]: n, ["--c" as string]: c }} title={`Trust score ${n}/100`}><span>{n}</span></span>;
}
export function Badges({ v, women }: { v: Verified; women?: boolean }) {
  const items: [keyof Verified, string][] = [["id", "ID verified"], ["phone", "Phone"], ["email", "Email"], ["vehicle", "Vehicle RC"], ["insurance", "Insured"]];
  return <div className="badges">{items.map(([k, l]) => <span key={k} className={`badge${v[k] ? "" : " no"}`}>{v[k] ? "✓ " : ""}{l}</span>)}{women && <span className="badge" style={{ color: "#f472b6", borderColor: "#f472b6", background: "rgba(244,114,182,.1)" }}>Women only</span>}</div>;
}
export function PersonRow({ id, to = true }: { id: string; to?: boolean }) {
  const dir = useDirectory(); const p = dir(id); const l = trustLabel(p.score);
  const inner = (<div className="row" style={{ justifyContent: "flex-start", gap: 12 }}>
    <Avatar name={p.name} color={p.color} /><div style={{ flex: 1 }}><b>{p.name}</b>
      <div className="mut">{p.count ? <><span className="warn">★ {p.rating.toFixed(1)}</span> · {p.count} reviews</> : "No reviews yet"} · {p.rides} rides</div></div>
    <div style={{ display: "grid", justifyItems: "center", gap: 2 }}><Score n={p.score} /><span className={`mut ${l.c}`} style={{ fontSize: 10 }}>{l.t}</span></div></div>);
  return to ? <Link to={`/person/${id}`} className="link" style={{ color: "inherit" }}>{inner}</Link> : inner;
}
