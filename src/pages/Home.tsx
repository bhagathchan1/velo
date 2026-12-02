import { Link } from "react-router-dom";
import { useStore } from "../lib/store";
import { daysUntil, drivingScore, efficiency, evEfficiency, suggestions } from "../lib/analytics";
import Icon from "../components/Icon";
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
      <div className="hero" style={{ ["--vc" as string]: v.color }}>
        <div className="row"><span className="plate">{v.plate}</span><Pill tone="ok">{v.fuel}</Pill></div>
        <div><span className="mut">{v.year}</span><h1>{v.make} {v.model}</h1></div>
        <div><span className="big">{v.odometer.toLocaleString()}</span> <span className="unit">km on the clock</span></div>
        <div className="hstats">
          <div><b>{drivingScore(trips)}</b><span className="mut">Score</span></div>
          <div><b>{eff ? eff.toFixed(1) : "—"}</b><span className="mut">{v.fuel === "ev" ? "km/kWh" : "km/l"}</span></div>
          <div><b>{next ? daysUntil(next.expires!) : "—"}d</b><span className="mut">Renewal</span></div>
        </div>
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
        {[["/carpool", "carpool", "Carpool", "Share rides"], ["/health", "health", "Health", "Live OBD-II"], ["/documents", "docs", "Documents", "Expiry tracking"], ["/stats", "stats", "Stats", "Mileage & score"], ["/intelligence", "intelligence", "Intelligence", "Chargers & tips"], ["/social", "drives", "Drives", "Share routes"], ["/lifecycle", "lifecycle", "Lifecycle", "Resale & TCO"], ["/expenses", "expenses", "Expenses", "Tolls & fuel"], ["/discover", "discover", "Discover", "Compare cars"], ["/workshops", "workshops", "Workshops", "Book service"], ["/parts", "parts", "Parts", "Verify SKU"], ["/timeline", "timeline", "Timeline", "Full history"], ["/sos", "sos", "SOS", "Roadside help"]].map(([to, ic, t, d]) =>
          <Link key={to} to={to} className="card tile"><span className="ic"><Icon name={ic} /></span><b>{t}</b><span>{d}</span></Link>)}
      </div>
    </>
  );
}
