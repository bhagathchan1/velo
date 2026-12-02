import { Link } from "react-router-dom";
import Icon from "../components/Icon";
const items = [
  ["/carpool", "carpool", "Carpool", "Share intercity rides with verified people"],
  ["/social", "drives", "Community drives", "Record routes, post photos, kudos & comments"],
  ["/stats", "stats", "Stats", "Mileage, cost per km, driving score, trips"],
  ["/expenses", "expenses", "Expenses & tolls", "Spend by category, FASTag & parking"],
  ["/intelligence", "intelligence", "Intelligence", "EV chargers nearby, manual-aware suggestions"],
  ["/discover", "discover", "Discover cars", "Compare cars, budget filter, EMI calculator"],
  ["/workshops", "workshops", "Workshops", "Service centres, ratings, book a slot"],
  ["/parts", "parts", "Parts checker", "Verify SKU authenticity & quote fairness"],
  ["/timeline", "timeline", "Timeline", "Complete vehicle history in one stream"],
  ["/lifecycle", "lifecycle", "Lifecycle", "TCO, resale value, transfer, scrappage"],
  ["/sos", "sos", "Roadside SOS", "Emergency numbers & location sharing"],
  ["/garage", "garage", "Garage & consent", "Vehicles, privacy, data export"],
  ["/landscape", "landscape", "Landscape & roadmap", "Market grid and project stages"],
];
export default function More() {
  return (<><div><h2>Explore</h2><h1>Everything in Velo</h1></div>
    <div className="list menu">{items.map(([to, ic, t, d]) => <Link key={to} to={to} className="card"><span className="ic"><Icon name={ic} /></span><div><b>{t}</b><span className="mut">{d}</span></div><span className="chev">›</span></Link>)}</div></>);
}
