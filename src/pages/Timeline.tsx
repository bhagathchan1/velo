import { useStore } from "../lib/store";
import { inr } from "../lib/analytics";

export default function Timeline() {
  const { s, vehicle: v } = useStore();
  const ev: { d: string; t: string; sub: string; ic: string }[] = [];
  if (v.purchaseDate) ev.push({ d: v.purchaseDate, ic: "🎉", t: "Purchased", sub: inr(v.purchasePrice) });
  s.docs.filter((x) => x.vehicleId === v.id).forEach((x) => ev.push({ d: x.issued, ic: "📄", t: x.title, sub: `${x.issuer}${x.amount ? " · " + inr(x.amount) : ""}` }));
  s.service.filter((x) => x.vehicleId === v.id).forEach((x) => ev.push({ d: x.date, ic: "🔧", t: `Service at ${x.workshop}`, sub: `${x.items} · ${inr(x.cost)} · ${x.odometer.toLocaleString()} km` }));
  s.fuelUps.filter((x) => x.vehicleId === v.id).forEach((x) => ev.push({ d: x.date, ic: "⛽", t: `Fuel-up ${x.litres} L`, sub: inr(x.cost) }));
  s.charges.filter((x) => x.vehicleId === v.id).forEach((x) => ev.push({ d: x.date, ic: "🔌", t: `Charge ${x.kwh} kWh`, sub: inr(x.cost) }));
  s.expenses.filter((x) => x.vehicleId === v.id && ["fine", "accessory"].includes(x.category)).forEach((x) => ev.push({ d: x.date, ic: x.category === "fine" ? "🚨" : "🧩", t: x.note, sub: inr(x.amount) }));
  s.bookings.filter((x) => x.vehicleId === v.id).forEach((x) => ev.push({ d: x.date, ic: "📅", t: `Booked: ${x.service}`, sub: "Upcoming" }));
  ev.sort((a, b) => b.d.localeCompare(a.d));
  return (<><div><h2>Full history</h2><h1>Vehicle timeline</h1></div><span className="mut">{ev.length} events for {v.make} {v.model}, shareable as verified history at resale.</span>
    <div className="list">{ev.map((e, i) => <div className="item" key={i}><div className="row"><b>{e.ic} {e.t}</b><span className="mut">{e.d}</span></div><span className="mut">{e.sub}</span></div>)}</div></>);
}
