import { Link } from "react-router-dom";
const items = [
  ["/social", "🛣️ Community drives", "Record routes, post photos, kudos, comments"],
  ["/stats", "📊 Stats", "Mileage, cost per km, driving score, trips"],
  ["/expenses", "💸 Expenses & tolls", "Spend by category, monthly chart, FASTag & parking"],
  ["/discover", "🔍 Discover cars", "Compare cars, budget filter, EMI calculator"],
  ["/workshops", "🔧 Workshops", "Nearby service centres, ratings, book a slot"],
  ["/parts", "🧩 Parts checker", "Verify SKU authenticity and quote fairness"],
  ["/timeline", "🕘 Timeline", "Complete vehicle history in one stream"],
  ["/sos", "🚨 Roadside SOS", "Emergency numbers and location sharing"],
  ["/intelligence", "🧠 Intelligence", "Nearby EV chargers, manual-aware suggestions"],
  ["/lifecycle", "♻️ Lifecycle", "Buy, own, resell, scrap — TCO, resale, transfer"],
  ["/garage", "🚗 Garage & consent", "Vehicles, privacy consent, data export"],
  ["/landscape", "🌏 Landscape & roadmap", "Market grid and project stages"],
];
export default function More() {
  return (<><div><h2>Explore</h2><h1>More</h1></div>
    <div className="list">{items.map(([to, t, d]) => <Link key={to} to={to} className="card link"><b>{t}</b><span className="mut">{d}</span></Link>)}</div></>);
}
