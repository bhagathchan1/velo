import { Link } from "react-router-dom";
const items = [
  ["/intelligence", "🧠 Intelligence", "Nearby EV chargers, manual-aware suggestions"],
  ["/social", "🤝 Social", "Route guides, reviews, ratings"],
  ["/lifecycle", "♻️ Lifecycle", "Buy, own, resell, scrap — TCO, resale, transfer"],
  ["/garage", "🚗 Garage & consent", "Vehicles, privacy consent, data export"],
  ["/landscape", "🌏 Landscape & roadmap", "Market grid and project stages"],
];
export default function More() {
  return (<><div><h2>Explore</h2><h1>More</h1></div>
    <div className="list">{items.map(([to, t, d]) => <Link key={to} to={to} className="card link"><b>{t}</b><span className="mut">{d}</span></Link>)}</div></>);
}
