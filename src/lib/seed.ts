import { scenery, syntheticRoute } from "./geo";
import { seedCarpool, type Person, type Ride, type RideRequest, type PReview } from "./carpool";
import type { Post, Expense, Booking, ExpCat, Vehicle, VehicleDoc, FuelUp, ChargeSession, ServiceRecord, Review, RouteGuide, Trip } from "./types";
const d = (daysFromNow: number) => new Date(Date.now() + daysFromNow * 86400000).toISOString().slice(0, 10);
export interface State {
  vehicles: Vehicle[]; activeId: string; docs: VehicleDoc[]; fuelUps: FuelUp[]; charges: ChargeSession[];
  service: ServiceRecord[]; trips: Trip[]; reviews: Review[]; guides: RouteGuide[]; likedGuides: string[]; people: Person[]; rides: Ride[]; requests: RideRequest[]; pReviews: PReview[]; posts: Post[]; expenses: Expense[]; bookings: Booking[];
  consent: { location: boolean; obd: boolean; share: boolean };
}
const mk = (): Expense[] => {
  const out: Expense[] = []; let n = 0;
  const add = (vehicleId: string, ago: number, category: ExpCat, amount: number, note: string) => out.push({ id: "e" + n++, vehicleId, date: d(-ago), category, amount, note });
  for (let m = 0; m < 6; m++) {
    const b = m * 30;
    add("v1", b + 5, "fuel", 3300 + (m % 3) * 150, "Full tank · HP Petrol Pump"); add("v1", b + 18, "fuel", 3400 + (m % 2) * 200, "Full tank · IOCL");
    add("v1", b + 9, "toll", 180 + m * 20, "FASTag · Ahmedabad-Vadodara Expy"); add("v1", b + 22, "toll", 95, "FASTag · SP Ring Road");
    add("v1", b + 12, "parking", 60 + m * 10, "Park+ · Alpha One Mall");
    add("v2", b + 4, "charging", 450 + (m % 3) * 60, "Tata Power SG Highway"); add("v2", b + 16, "charging", 520, "Home charging (est.)");
    add("v2", b + 10, "toll", 130, "FASTag"); add("v2", b + 25, "parking", 80, "Park+ · Iscon");
  }
  add("v1", 240, "service", 6200, "Periodic service · Honda Cars"); add("v1", 335, "insurance", 18400, "ACKO comprehensive");
  add("v2", 120, "service", 3800, "Tata Motors SG Highway"); add("v2", 90, "insurance", 24100, "Tata AIG");
  add("v1", 150, "accessory", 4500, "Seat covers"); add("v2", 60, "accessory", 2200, "Dashcam"); add("v1", 70, "fine", 500, "Challan · signal jump");
  return out;
};
const posts = (): Post[] => [
  { id: "p1", author: "Bhagath C.", vehicle: "Honda City", title: "Saputara sunrise drive", caption: "Left at 4:45am, mist all the way up the ghat. Smooth tarmac after Waghai.", date: d(-3), km: 412, mins: 470, route: syntheticRoute(1, 60, [20.57, 73.75]), photos: [scenery("#fb923c", "#7c3aed", "Sunrise · Saputara"), scenery("#34d399", "#065f46", "Ghat section")], kudos: 47, kudosed: false, comments: [{ author: "Hiral P.", text: "Gorgeous! Which cafe did you stop at?" }, { author: "Arjun S.", text: "Adding this to my list 🔥" }], tags: ["Scenic", "Weekend"] },
  { id: "p2", author: "Meera K.", vehicle: "Tata Nexon EV", title: "SG Highway EV efficiency run", caption: "Hit 7.8 km/kWh in eco mode. Charged at Tata Power on the way back.", date: d(-5), km: 36, mins: 55, route: syntheticRoute(2, 36), photos: [scenery("#38bdf8", "#1e3a8a", "Charging stop")], kudos: 22, kudosed: false, comments: [{ author: "Bhagath C.", text: "Nice efficiency!" }], tags: ["EV", "City"] },
  { id: "p3", author: "Arjun S.", vehicle: "Hyundai Creta", title: "Nal Sarovar bird-watching run", caption: "Flamingos everywhere. Last 2 km is unpaved, go slow.", date: d(-9), km: 152, mins: 180, route: syntheticRoute(3, 50, [22.78, 72.0]), photos: [scenery("#facc15", "#b45309", "Nal Sarovar"), scenery("#60a5fa", "#0c4a6e", "Lake view"), scenery("#a3e635", "#14532d", "Wetlands")], kudos: 31, kudosed: false, comments: [], tags: ["Wildlife", "Day trip"] },
  { id: "p4", author: "Hiral P.", vehicle: "Maruti Swift", title: "Morning commute, new route", caption: "Avoided the SP Ring Road jam. Saved 12 minutes.", date: d(-1), km: 19, mins: 31, route: syntheticRoute(4, 19, [23.05, 72.55]), photos: [], kudos: 9, kudosed: false, comments: [], tags: ["Commute"] },
];
export const seed = (): State => ({
  ...seedCarpool(),
  posts: posts(),
  expenses: mk(), bookings: [],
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
    { id: "f0a", vehicleId: "v1", date: d(-150), odometer: 35400, litres: 33, cost: 3300, full: true },
    { id: "f0b", vehicleId: "v1", date: d(-125), odometer: 35950, litres: 34.5, cost: 3470, full: true },
    { id: "f0c", vehicleId: "v1", date: d(-100), odometer: 36500, litres: 34, cost: 3420, full: true },
    { id: "f1", vehicleId: "v1", date: d(-75), odometer: 37100, litres: 34, cost: 3460, full: true },
    { id: "f2", vehicleId: "v1", date: d(-50), odometer: 37640, litres: 33, cost: 3360, full: true },
    { id: "f3", vehicleId: "v1", date: d(-25), odometer: 38150, litres: 31, cost: 3150, full: true },
    { id: "f4", vehicleId: "v1", date: d(-4), odometer: 38420, litres: 16.4, cost: 1670, full: true },
  ],
  charges: [
    { id: "c0a", vehicleId: "v2", date: d(-60), odometer: 12450, kwh: 31, cost: 465 },
    { id: "c0b", vehicleId: "v2", date: d(-48), odometer: 12800, kwh: 34, cost: 510 },
    { id: "c0c", vehicleId: "v2", date: d(-36), odometer: 13150, kwh: 33, cost: 495 },
    { id: "c0d", vehicleId: "v2", date: d(-28), odometer: 13450, kwh: 30, cost: 450 },
    { id: "c1", vehicleId: "v2", date: d(-20), odometer: 13700, kwh: 28, cost: 420 },
    { id: "c2", vehicleId: "v2", date: d(-12), odometer: 13950, kwh: 36, cost: 540 },
    { id: "c3", vehicleId: "v2", date: d(-4), odometer: 14230, kwh: 33, cost: 495 },
  ],
  service: [
    { id: "s1", vehicleId: "v1", date: d(-240), odometer: 31900, workshop: "Honda Cars Ahmedabad", items: "Engine oil + filter, air filter, brake check", cost: 6200, partSku: "HON-15400-PLM" },
    { id: "s2", vehicleId: "v2", date: d(-120), odometer: 10800, workshop: "Tata Motors SG Highway", items: "Coolant check, brake fluid, cabin filter", cost: 3800 },
  ],
  trips: [
    { id: "t0a", vehicleId: "v1", date: d(-10), km: 60, mins: 95, hardBrakes: 3, hardAccels: 2, overspeedPct: 6 },
    { id: "t0b", vehicleId: "v1", date: d(-8), km: 25, mins: 45, hardBrakes: 0, hardAccels: 0, overspeedPct: 0 },
    { id: "t0c", vehicleId: "v1", date: d(-6), km: 210, mins: 200, hardBrakes: 2, hardAccels: 3, overspeedPct: 9 },
    { id: "t0d", vehicleId: "v2", date: d(-7), km: 52, mins: 70, hardBrakes: 1, hardAccels: 0, overspeedPct: 2 },
    { id: "t0e", vehicleId: "v2", date: d(-5), km: 24, mins: 38, hardBrakes: 0, hardAccels: 0, overspeedPct: 0 },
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
    { id: "g1", title: "Ahmedabad → Saputara weekend drive", author: "Bhagath C.", km: 410, mins: 460, vibe: "Scenic ghat", likes: 128, notes: "Charge at Surat Tata Power; best light 6–8am." },
    { id: "g2", title: "SG Highway cafe loop", author: "Bhagath C.", km: 28, mins: 55, vibe: "City", likes: 54, notes: "Good for EV efficiency, smooth roads." },
    { id: "g3", title: "Nal Sarovar sunrise run", author: "Hiral P.", km: 150, mins: 175, vibe: "Wildlife", likes: 87, notes: "Leave by 4:30am; unpaved last 2 km." },
  ],
  likedGuides: [],
  consent: { location: true, obd: true, share: false },
});
