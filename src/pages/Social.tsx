import { useEffect, useRef, useState } from "react";
import { uid, useStore } from "../lib/store";
import { downscale, haversine, parseGpx, routeKm, syntheticRoute } from "../lib/geo";
import type { LatLng, Post } from "../lib/types";
import Icon from "../components/Icon";
import { Card, RouteMap } from "../components/ui";

const ago = (iso: string) => { const d = Math.round((Date.now() - new Date(iso).getTime()) / 86400000); return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`; };
const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`);

function PostCard({ p }: { p: Post }) {
  const { set } = useStore(); const [txt, setTxt] = useState("");
  const upd = (f: (p: Post) => Post) => set((x) => ({ ...x, posts: x.posts.map((q) => (q.id === p.id ? f(q) : q)) }));
  return (
    <div className="card">
      <div className="row" style={{ justifyContent: "flex-start" }}><span className="avatar">{p.author[0]}</span>
        <div><b>{p.author}</b><div className="mut">{p.vehicle} · {ago(p.date)}</div></div></div>
      <h3>{p.title}</h3>{p.caption && <span>{p.caption}</span>}
      <div className="stat3"><div><b>{p.km.toFixed(p.km < 100 ? 1 : 0)} km</b><span className="mut">distance</span></div><div><b>{fmt(p.mins)}</b><span className="mut">time</span></div>
        <div><b>{p.mins ? Math.round((p.km / p.mins) * 60) : 0} km/h</b><span className="mut">avg speed</span></div></div>
      <RouteMap route={p.route} />
      {p.photos.length > 0 && <div className="photos">{p.photos.map((src, i) => <img key={i} src={src} alt={`${p.title} photo ${i + 1}`} />)}</div>}
      <div className="row" style={{ justifyContent: "flex-start", flexWrap: "wrap" }}>{p.tags.map((t) => <span className="pill" key={t}>#{t}</span>)}</div>
      <div className="row"><button className={p.kudosed ? "sm" : "ghost sm"} onClick={() => upd((q) => ({ ...q, kudosed: !q.kudosed, kudos: q.kudos + (q.kudosed ? -1 : 1) }))}><span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="thumb" size={16} /> Kudos {p.kudos}</span></button>
        <a className="link mut" href={`https://www.openstreetmap.org/?mlat=${p.route[0]?.[0]}&mlon=${p.route[0]?.[1]}&zoom=11`} target="_blank" rel="noreferrer">View start on map →</a></div>
      {p.comments.map((c, i) => <div key={i} className="item"><b>{c.author}</b><span>{c.text}</span></div>)}
      <form onSubmit={(e) => { e.preventDefault(); if (!txt.trim()) return; upd((q) => ({ ...q, comments: [...q.comments, { author: "You", text: txt.trim() }] })); setTxt(""); }}>
        <input placeholder="Add a comment…" value={txt} onChange={(e) => setTxt(e.target.value)} /></form>
    </div>
  );
}

function Record({ done }: { done: () => void }) {
  const { s, set, vehicle: v } = useStore();
  const [route, setRoute] = useState<LatLng[]>([]); const [rec, setRec] = useState(false); const [secs, setSecs] = useState(0); const [err, setErr] = useState("");
  const [photos, setPhotos] = useState<string[]>([]); const [f, setF] = useState({ title: "", caption: "", tags: "" });
  const watch = useRef<number | null>(null); const tick = useRef<number | undefined>(undefined);
  const stop = () => { if (watch.current !== null) navigator.geolocation.clearWatch(watch.current); watch.current = null; clearInterval(tick.current); setRec(false); };
  useEffect(() => stop, []);
  const start = () => {
    setErr(""); if (!s.consent.location) return setErr("Enable location consent in Garage first.");
    if (!navigator.geolocation) return setErr("Geolocation is not available. Use Demo drive or import a GPX.");
    setRoute([]); setSecs(0); setRec(true); tick.current = window.setInterval(() => setSecs((x) => x + 1), 1000);
    watch.current = navigator.geolocation.watchPosition((p) => setRoute((r) => {
      const pt: LatLng = [p.coords.latitude, p.coords.longitude]; return !r.length || haversine(r[r.length - 1], pt) > 0.005 ? [...r, pt] : r;
    }), (e) => { setErr(e.message); stop(); }, { enableHighAccuracy: true });
  };
  const demo = () => { stop(); const r = syntheticRoute(Math.random() * 10, 15 + Math.random() * 40); setRoute(r); setSecs(Math.round(routeKm(r) * 60 * 1.3)); setF((x) => ({ ...x, title: x.title || "Evening drive" })); };
  const gpx = async (file?: File) => { if (!file) return; const r = parseGpx(await file.text()); if (r.length < 2) return setErr("No track points found in that GPX."); stop(); setRoute(r); setSecs(Math.round(routeKm(r) * 60 * 1.3)); };
  const pics = async (files: FileList | null) => { if (!files) return; try { const out = await Promise.all([...files].slice(0, 6).map((x) => downscale(x))); setPhotos((p) => [...p, ...out].slice(0, 6)); } catch (e: any) { setErr(e.message); } };
  const km = routeKm(route), mins = Math.max(1, Math.round(secs / 60));
  const post = (e: React.FormEvent) => { e.preventDefault(); if (!f.title || route.length < 2) return setErr("Record or import a route, and add a title.");
    set((x) => ({ ...x, posts: [{ id: uid(), author: "You", vehicle: `${v.make} ${v.model}`, title: f.title, caption: f.caption, date: new Date().toISOString().slice(0, 10), km, mins, route, photos, kudos: 0, kudosed: false, comments: [], tags: f.tags.split(/[\s,#]+/).filter(Boolean) }, ...x.posts] })); done(); };
  return (
    <>
      <Card><b>Record a drive</b>
        <div className="stat3"><div><b>{km.toFixed(1)}</b><span className="mut">km</span></div><div><b>{fmt(mins)}</b><span className="mut">time</span></div><div><b>{secs ? Math.round((km / secs) * 3600) : 0}</b><span className="mut">km/h</span></div></div>
        <RouteMap route={route} />
        <div className="row">{rec ? <button onClick={stop}>■ Stop</button> : <button onClick={start}>● Start GPS</button>}<button className="ghost" onClick={demo}>Demo drive</button>
          <label className="ghost" style={{ cursor: "pointer", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--line)", background: "var(--card2)" }}>Import GPX<input type="file" accept=".gpx" hidden onChange={(e) => gpx(e.target.files?.[0])} /></label></div>
        {err && <span className="bad">{err}</span>}</Card>
      <Card><b>Share it</b><form onSubmit={post}>
        <input placeholder="Title" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />
        <textarea rows={2} placeholder="Tell the story — road conditions, stops, tips" value={f.caption} onChange={(e) => setF({ ...f, caption: e.target.value })} />
        <input placeholder="Tags e.g. scenic, ev, weekend" value={f.tags} onChange={(e) => setF({ ...f, tags: e.target.value })} />
        <label>Photos (up to 6)<input type="file" accept="image/*" multiple onChange={(e) => pics(e.target.files)} /></label>
        {photos.length > 0 && <div className="thumbs">{photos.map((p, i) => <img key={i} src={p} alt="" />)}</div>}
        <button>Post drive</button></form></Card>
    </>
  );
}

export default function Social() {
  const { s, set } = useStore();
  const [tab, setTab] = useState<"feed" | "record" | "guides" | "reviews">("feed");
  const [r, setR] = useState({ target: "", rating: 5, text: "" });
  const [flt, setFlt] = useState("");
  const post = (e: React.FormEvent) => { e.preventDefault(); if (!r.target || !r.text) return;
    set((x) => ({ ...x, reviews: [{ id: uid(), author: "You", target: r.target, rating: r.rating, text: r.text, date: new Date().toISOString().slice(0, 10) }, ...x.reviews] })); setR({ target: "", rating: 5, text: "" }); };
  const like = (id: string) => set((x) => ({ ...x, likedGuides: x.likedGuides.includes(id) ? x.likedGuides.filter((g) => g !== id) : [...x.likedGuides, id] }));
  const feed = s.posts.filter((p) => !flt || p.tags.some((t) => t.toLowerCase() === flt.toLowerCase()));
  const tags = [...new Set(s.posts.flatMap((p) => p.tags))];
  const mine = s.posts.filter((p) => p.author === "You");
  return (
    <>
      <div><h2>Layer 05</h2><h1>Community</h1></div>
      <div className="tabs">{(["feed", "record", "guides", "reviews"] as const).map((t) => <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t === "record" ? "＋ Record / post" : t[0].toUpperCase() + t.slice(1)}</button>)}</div>
      {tab === "feed" && <>
        {mine.length > 0 && <Card><b>Your drives</b><span className="mut">{mine.length} posts · {mine.reduce((a, p) => a + p.km, 0).toFixed(0)} km shared · {mine.reduce((a, p) => a + p.kudos, 0)} kudos</span></Card>}
        <div className="tabs"><button className={!flt ? "on" : ""} onClick={() => setFlt("")}>All</button>{tags.map((t) => <button key={t} className={flt === t ? "on" : ""} onClick={() => setFlt(t)}>#{t}</button>)}</div>
        {feed.map((p) => <PostCard key={p.id} p={p} />)}</>}
      {tab === "record" && <Record done={() => setTab("feed")} />}
      {tab === "guides" && <div className="list">{s.guides.map((g) => <div className="item" key={g.id}><div className="row"><b>{g.title}</b><span className="pill">{g.vibe}</span></div>
        <RouteMap route={syntheticRoute(g.km, Math.min(60, g.km / 3))} height={90} />
        <span className="mut">by {g.author} · {g.km} km · {fmt(g.mins)}</span><span>{g.notes}</span>
        <button className={s.likedGuides.includes(g.id) ? "sm" : "ghost sm"} style={{ justifySelf: "start" }} onClick={() => like(g.id)}>♥ {g.likes + (s.likedGuides.includes(g.id) ? 1 : 0)}</button></div>)}</div>}
      {tab === "reviews" && <>
        <Card><form onSubmit={post}>
          <input placeholder="What are you reviewing? (car, charger, workshop)" value={r.target} onChange={(e) => setR({ ...r, target: e.target.value })} />
          <select value={r.rating} onChange={(e) => setR({ ...r, rating: +e.target.value })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)}</option>)}</select>
          <textarea rows={2} placeholder="Your experience" value={r.text} onChange={(e) => setR({ ...r, text: e.target.value })} /><button>Post review</button></form></Card>
        <div className="list">{s.reviews.map((x) => <div className="item" key={x.id}><div className="row"><b>{x.target}</b><span className="warn">{"★".repeat(x.rating)}</span></div>
          <span>{x.text}</span><span className="mut">{x.author} · {x.date}</span></div>)}</div></>}
    </>
  );
}
