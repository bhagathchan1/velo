import { Link } from "react-router-dom";
import { useStore } from "../lib/store";
import { daysUntil, drivingScore, efficiency, evEfficiency, suggestions } from "../lib/analytics";
import { Card, Pill, RouteMap } from "../components/ui";
import { TIPS } from "../lib/data";
import { inr } from "../lib/analytics";

export default function Home() {
  const { s, vehicle: v } = useStore();
  const docs = s.docs.filter((d) => d.vehicleId === v.id), svc = s.service.filter((x) => x.vehicleId === v.id);
  const trips = s.trips.filter((t) => t.vehicleId === v.id);
  const sug = suggestions(v, docs, svc);
  const eff = v.fuel === "ev" ? evEfficiency(s.charges.filter((c) => c.vehicleId === v.id)) : efficiency(s.fuelUps.filter((f) => f.vehicleId === v.id));
  const next = docs.filter((d) => d.expires).sort((a, b) => daysUntil(a.expires!) - daysUntil(b.expires!))[0];
  return (
    <>
      <div><h2>{v.year} · {v.plate}</h2><h1>{v.make} {v.model}</h1></div>
      <div className="grid2">
        <Card><span className="mut">Odometer</span><span className="big">{v.odometer.toLocaleString()}<span className="unit"> km</span></span></Card>
        <Card><span className="mut">Driving score</span><span className="big">{drivingScore(trips)}<span className="unit"> /100</span></span></Card>
        <Card><span className="mut">Efficiency</span><span className="big">{eff ? eff.toFixed(1) : "—"}<span className="unit"> {v.fuel === "ev" ? "km/kWh" : "km/l"}</span></span></Card>
        <Card><span className="mut">Next renewal</span><span className="big">{next ? daysUntil(next.expires!) : "—"}<span className="unit"> days</span></span><span className="mut">{next?.title}</span></Card>
      </div>
      <h2>Needs your attention</h2>
      <div className="list">
        {sug.slice(0, 4).map((x) => (
          <div className="item" key={x.id}><div className="row"><b>{x.title}</b><Pill tone={x.urgency}>{x.urgency}</Pill></div><span className="mut">{x.detail}</span></div>
        ))}
      </div>
      <Card><span className="mut">💡 Tip of the day</span><span>{TIPS[new Date().getDate() % TIPS.length]}</span></Card>
      <Card><div className="row"><b>This month</b><Link className="link" to="/expenses">Details →</Link></div>
        <span className="big">{inr(s.expenses.filter((e) => e.vehicleId === v.id && e.date.startsWith(new Date().toISOString().slice(0, 7))).reduce((a, e) => a + e.amount, 0))}</span><span className="mut">spent on this vehicle</span></Card>
      {s.posts[0] && <><h2>From the community</h2><Link to="/social" className="card link"><b>{s.posts[0].title}</b><span className="mut">{s.posts[0].author} · {s.posts[0].km.toFixed(0)} km · 👍 {s.posts[0].kudos}</span><RouteMap route={s.posts[0].route} height={110} /></Link></>}
      <h2>Everything in Velo</h2>
      <div className="grid2">
        {[["/health", "🩺 Health"], ["/documents", "📄 Documents"], ["/stats", "📊 Stats"], ["/intelligence", "🧠 Intelligence"], ["/social", "🤝 Social"], ["/lifecycle", "♻️ Lifecycle"], ["/expenses", "💸 Expenses"], ["/discover", "🔍 Discover"], ["/workshops", "🔧 Workshops"], ["/parts", "🧩 Parts"], ["/timeline", "🕘 Timeline"], ["/sos", "🚨 SOS"]].map(([to, l]) =>
          <Link key={to} to={to} className="card link">{l}</Link>)}
      </div>
    </>
  );
}
