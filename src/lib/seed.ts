import type { Vehicle, VehicleDoc, FuelUp, ChargeSession, ServiceRecord, Review, RouteGuide, Trip } from "./types";
const d = (daysFromNow: number) => new Date(Date.now() + daysFromNow * 86400000).toISOString().slice(0, 10);
export interface State {
  vehicles: Vehicle[]; activeId: string; docs: VehicleDoc[]; fuelUps: FuelUp[]; charges: ChargeSession[];
  service: ServiceRecord[]; trips: Trip[]; reviews: Review[]; guides: RouteGuide[]; likedGuides: string[];
  consent: { location: boolean; obd: boolean; share: boolean };
}
export const seed = (): State => ({
  vehicles: [
    { id: "v1", make: "Honda", model: "City", year: 2021, plate: "GJ-01-AB-4821", fuel: "petrol", odometer: 38420, purchaseDate: "2021-03-14", purchasePrice: 1250000, color: "#38bdf8" },
    { id: "v2", make: "Tata", model: "Nexon EV", year: 2023, plate: "GJ-27-CD-1190", fuel: "ev", odometer: 14382, purchaseDate: "2023-08-02", purchasePrice: 1550000, batteryKwh: 40.5, color: "#a78bfa" },
  ],
  activeId: "v1",
  docs: [
    { id: "d1", vehicleId: "v1", type: "insurance", title: "Comprehensive insurance", issuer: "ACKO", issued: d(-335), expires: d(24), amount: 18400 },
    { id: "d2", vehicleId: "v1", type: "puc", title: "PUC certificate", issuer: "RTO Ahmedabad", issued: d(-200), expires: d(165) },
    { id: "d3", vehicleId: "v1", type: "rc", title: "Registration certificate", issuer: "VAHAN", issued: "2021-03-20", expires: d(2900) },
    { id: "d4", vehicleId: "v1", type: "purchase", title: "Purchase invoice", issuer: "Honda Cars Ahmedabad", issued: "2021-03-14", amount: 1250000 },
    { id: "d5", vehicleId: "v2", type: "insurance", title: "Comprehensive insurance", issuer: "Tata AIG", issued: d(-90), expires: d(275), amount: 24100 },
    { id: "d6", vehicleId: "v2", type: "warranty", title: "Battery warranty (8 yr/160,000 km)", issuer: "Tata Motors", issued: "2023-08-02", expires: "2031-08-02" },
  ],
  fuelUps: [
    { id: "f1", vehicleId: "v1", date: d(-75), odometer: 37100, litres: 34, cost: 3460, full: true },
    { id: "f2", vehicleId: "v1", date: d(-50), odometer: 37640, litres: 33, cost: 3360, full: true },
    { id: "f3", vehicleId: "v1", date: d(-25), odometer: 38150, litres: 31, cost: 3150, full: true },
    { id: "f4", vehicleId: "v1", date: d(-4), odometer: 38420, litres: 16.4, cost: 1670, full: true },
  ],
  charges: [
    { id: "c1", vehicleId: "v2", date: d(-20), odometer: 13700, kwh: 28, cost: 420 },
    { id: "c2", vehicleId: "v2", date: d(-12), odometer: 13950, kwh: 36, cost: 540 },
    { id: "c3", vehicleId: "v2", date: d(-4), odometer: 14230, kwh: 33, cost: 495 },
  ],
  service: [
    { id: "s1", vehicleId: "v1", date: d(-240), odometer: 31900, workshop: "Honda Cars Ahmedabad", items: "Engine oil + filter, air filter, brake check", cost: 6200, partSku: "HON-15400-PLM" },
    { id: "s2", vehicleId: "v2", date: d(-120), odometer: 10800, workshop: "Tata Motors SG Highway", items: "Coolant check, brake fluid, cabin filter", cost: 3800 },
  ],
  trips: [
    { id: "t1", vehicleId: "v1", date: d(-3), km: 42, mins: 78, hardBrakes: 1, hardAccels: 0, overspeedPct: 2 },
    { id: "t2", vehicleId: "v1", date: d(-2), km: 18, mins: 40, hardBrakes: 0, hardAccels: 1, overspeedPct: 0 },
    { id: "t3", vehicleId: "v1", date: d(-1), km: 120, mins: 130, hardBrakes: 2, hardAccels: 1, overspeedPct: 5 },
    { id: "t4", vehicleId: "v2", date: d(-1), km: 36, mins: 55, hardBrakes: 0, hardAccels: 0, overspeedPct: 1 },
  ],
  reviews: [
    { id: "r1", author: "Hiral P.", target: "Honda City 2021", rating: 4, text: "Smooth CVT, real-world 16 km/l in city. Boot is huge.", date: d(-30) },
    { id: "r2", author: "Arjun S.", target: "Ather Grid · Bopal (charger)", rating: 5, text: "Always working, fast, clean bay.", date: d(-9) },
    { id: "r3", author: "Meera K.", target: "Tata Nexon EV 2023", rating: 4, text: "Range is ~280 km real-world. Charging network is improving.", date: d(-15) },
  ],
  guides: [
    { id: "g1", title: "Ahmedabad → Saputara weekend drive", author: "Gowtham H.", km: 410, mins: 460, vibe: "Scenic ghat", likes: 128, notes: "Charge at Surat Tata Power; best light 6–8am." },
    { id: "g2", title: "SG Highway cafe loop", author: "Bhagath C.", km: 28, mins: 55, vibe: "City", likes: 54, notes: "Good for EV efficiency, smooth roads." },
    { id: "g3", title: "Nal Sarovar sunrise run", author: "Hiral P.", km: 150, mins: 175, vibe: "Wildlife", likes: 87, notes: "Leave by 4:30am; unpaved last 2 km." },
  ],
  likedGuides: [],
  consent: { location: true, obd: true, share: false },
});
