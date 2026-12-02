import { haversine } from "./geo";
import type { FuelType, VehicleDoc } from "./types";

export const CITIES: Record<string, [number, number]> = {
  Ahmedabad: [23.03, 72.58], Vadodara: [22.31, 73.18], Surat: [21.17, 72.83], Rajkot: [22.3, 70.8], Udaipur: [24.58, 73.71],
  Jaipur: [26.91, 75.79], Delhi: [28.61, 77.21], Mumbai: [19.08, 72.88], Pune: [18.52, 73.86], Goa: [15.5, 73.83],
  Bengaluru: [12.97, 77.59], Chennai: [13.08, 80.27], Hyderabad: [17.39, 78.49], Indore: [22.72, 75.86],
};
export const roadKm = (a: string, b: string) => Math.round(haversine(CITIES[a], CITIES[b]) * 1.28);
export const durationMins = (km: number) => Math.round((km / 58) * 60 + (km > 250 ? 30 : 10)); // avg speed + rest stop
const ENERGY: Record<FuelType, number> = { petrol: 6.0, diesel: 5.2, cng: 3.2, ev: 1.8, hybrid: 4.2 }; // ₹/km
const TOLL = 1.2; // ₹/km typical expressway average

/** Carpooling is cost-sharing, not a taxi: fair per-seat max = (energy + tolls) split across driver + passengers. */
export function fareBreakdown(km: number, fuel: FuelType, seats: number) {
  const energy = Math.round(km * ENERGY[fuel]), toll = Math.round(km * TOLL), total = energy + toll;
  const perSeat = Math.round(total / (seats + 1) / 5) * 5;
  return { energy, toll, total, perSeat, people: seats + 1 };
}
export const fairLabel = (price: number, fair: number) => (price <= fair ? { ok: true, pct: 0 } : { ok: false, pct: Math.round(((price - fair) / fair) * 100) });

export interface Verified { phone: boolean; email: boolean; id: boolean; vehicle: boolean; insurance: boolean }
export interface Person { id: string; name: string; color: string; bio: string; since: number; rating: number; count: number; rides: number; response: number; langs: string; verified: Verified }
export interface Ride {
  id: string; driverId: string; from: string; to: string; date: string; time: string; seats: number; price: number; pickup: string; drop: string;
  vehicle: string; plate: string; fuel: FuelType; km: number; women: boolean; smoking: boolean; pets: boolean; music: boolean; note: string; status: "open" | "completed";
}
export interface RideRequest { id: string; rideId: string; userId: string; seats: number; status: "pending" | "accepted" | "declined" | "completed"; message: string; reviewed: boolean }
export interface PReview { rideId?: string; id: string; aboutId: string; author: string; role: "driver" | "passenger"; rating: number; tags: string[]; text: string; date: string }
export const REVIEW_TAGS = ["Punctual", "Safe driver", "Clean car", "Friendly", "Good conversation", "Fair fare", "Matched the listing", "Comfortable ride"];

/** 0–100 trust score: identity + vehicle verification, ratings, and experience. */
export function trustScore(v: Verified, rating: number, reviews: number, rides: number) {
  const ver = (v.phone ? 10 : 0) + (v.email ? 5 : 0) + (v.id ? 25 : 0) + (v.vehicle ? 10 : 0) + (v.insurance ? 10 : 0);
  const rate = reviews ? (rating / 5) * 30 * Math.min(1, reviews / 5 + 0.4) : 0;
  const exp = Math.min(10, rides / 5);
  return Math.min(100, Math.round(ver + rate + exp));
}
export const trustLabel = (n: number) => (n >= 80 ? { t: "Highly trusted", c: "ok" } : n >= 55 ? { t: "Good standing", c: "soon" } : { t: "New member", c: "overdue" });

/** Combine a person's baseline stats with reviews posted in-app. */
export function ratingOf(p: Person, rs: PReview[]) {
  const mine = rs.filter((r) => r.aboutId === p.id && !r.id.startsWith("seed"));
  const n = p.count + mine.length; const sum = p.rating * p.count + mine.reduce((a, r) => a + r.rating, 0);
  return { rating: n ? sum / n : 0, count: n };
}
export function myVerified(base: Verified, docs: VehicleDoc[], vehicleId: string): Verified {
  const mine = docs.filter((d) => d.vehicleId === vehicleId);
  return { ...base, vehicle: mine.some((d) => d.type === "rc"), insurance: mine.some((d) => d.type === "insurance" && d.expires && new Date(d.expires) > new Date()) };
}
export const seatsLeft = (r: Ride, reqs: RideRequest[]) => r.seats - reqs.filter((q) => q.rideId === r.id && (q.status === "accepted" || q.status === "completed")).reduce((a, q) => a + q.seats, 0);
export const fmtDate = (iso: string) => new Date(iso + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
export const addMins = (t: string, m: number) => { const [h, mm] = t.split(":").map(Number); const x = h * 60 + mm + m; return `${String(Math.floor(x / 60) % 24).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`; };

const d = (n: number) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
const V = (a: boolean, b: boolean, c: boolean, e: boolean, f: boolean): Verified => ({ phone: a, email: b, id: c, vehicle: e, insurance: f });
export const seedCarpool = () => {
  const people: Person[] = [
    { id: "me", name: "Bhagath C.", color: "#fc4c02", bio: "MBA student at IIM Ahmedabad. Weekend drives and careful on highways.", since: 2024, rating: 4.8, count: 11, rides: 14, response: 96, langs: "English, Hindi, Telugu", verified: V(true, true, false, true, true) },
    { id: "p1", name: "Rahul M.", color: "#38bdf8", bio: "Product manager. Drive Ahmedabad–Mumbai every second week. Quiet, punctual, AC always on.", since: 2021, rating: 4.9, count: 142, rides: 168, response: 99, langs: "English, Hindi, Gujarati", verified: V(true, true, true, true, true) },
    { id: "p2", name: "Priya S.", color: "#f472b6", bio: "Doctor. Women-only rides to Udaipur most weekends.", since: 2022, rating: 4.8, count: 63, rides: 71, response: 97, langs: "English, Hindi", verified: V(true, true, true, true, true) },
    { id: "p3", name: "Karan P.", color: "#a78bfa", bio: "Software engineer, regular Vadodara–Pune commuter.", since: 2023, rating: 4.5, count: 24, rides: 31, response: 88, langs: "English, Marathi, Hindi", verified: V(true, true, true, true, false) },
    { id: "p4", name: "Neha D.", color: "#34d399", bio: "Consultant. Calm driver, good playlists.", since: 2022, rating: 4.7, count: 48, rides: 55, response: 94, langs: "English, Gujarati", verified: V(true, true, true, true, true) },
    { id: "p5", name: "Vikram J.", color: "#fbbf24", bio: "New to the platform.", since: 2026, rating: 0, count: 0, rides: 0, response: 60, langs: "Hindi", verified: V(true, false, false, false, false) },
    { id: "p6", name: "Ayesha K.", color: "#fb923c", bio: "Frequent passenger, always on time.", since: 2023, rating: 4.9, count: 19, rides: 22, response: 100, langs: "English, Urdu, Hindi", verified: V(true, true, true, false, false) },
    { id: "p7", name: "Dev R.", color: "#60a5fa", bio: "Student, travels light.", since: 2025, rating: 4.4, count: 5, rides: 6, response: 90, langs: "English, Hindi", verified: V(true, true, false, false, false) },
  ];
  const base = { smoking: false, pets: false, music: true, women: false, status: "open" as const };
  const rides: Ride[] = [
    { id: "r1", driverId: "p1", from: "Ahmedabad", to: "Mumbai", date: d(2), time: "06:00", seats: 3, price: 750, pickup: "SG Highway, Iscon Cross Roads", drop: "Andheri East metro", vehicle: "Hyundai Creta", plate: "GJ-01-KM-7712", fuel: "petrol", km: roadKm("Ahmedabad", "Mumbai"), ...base, note: "One 15 min break at Vapi. Cabin luggage only please." },
    { id: "r2", driverId: "p2", from: "Ahmedabad", to: "Udaipur", date: d(1), time: "07:30", seats: 3, price: 330, pickup: "Thaltej Cross Roads", drop: "Udaipur City Palace gate", vehicle: "Maruti Dzire", plate: "GJ-27-PS-2290", fuel: "petrol", km: roadKm("Ahmedabad", "Udaipur"), ...base, women: true, note: "Women-only. Ghat section is slow; we reach by noon." },
    { id: "r3", driverId: "p3", from: "Vadodara", to: "Pune", date: d(3), time: "05:30", seats: 2, price: 620, pickup: "Alkapuri circle", drop: "Hinjewadi Phase 1", vehicle: "Tata Nexon", plate: "GJ-06-KP-1180", fuel: "petrol", km: roadKm("Vadodara", "Pune"), ...base, pets: true, note: "Pets welcome. Pickup flexible within 2 km." },
    { id: "r4", driverId: "p4", from: "Surat", to: "Ahmedabad", date: d(1), time: "18:00", seats: 3, price: 230, pickup: "Piplod, Surat", drop: "Maninagar, Ahmedabad", vehicle: "Honda Amaze", plate: "GJ-05-ND-6034", fuel: "petrol", km: roadKm("Surat", "Ahmedabad"), ...base, note: "Reach by 9:30 pm." },
    { id: "r5", driverId: "p5", from: "Ahmedabad", to: "Jaipur", date: d(4), time: "05:00", seats: 3, price: 1500, pickup: "Naroda", drop: "Jaipur railway station", vehicle: "Toyota Innova", plate: "GJ-01-VJ-9001", fuel: "diesel", km: roadKm("Ahmedabad", "Jaipur"), ...base, note: "Pay half in advance." },
    { id: "r6", driverId: "p1", from: "Mumbai", to: "Goa", date: d(6), time: "05:00", seats: 3, price: 900, pickup: "Bandra Kurla Complex", drop: "Panjim bus stand", vehicle: "Hyundai Creta", plate: "GJ-01-KM-7712", fuel: "petrol", km: roadKm("Mumbai", "Goa"), ...base, note: "Scenic coastal route, one lunch stop." },
    { id: "r7", driverId: "p4", from: "Bengaluru", to: "Chennai", date: d(3), time: "06:30", seats: 2, price: 520, pickup: "Silk Board", drop: "Koyambedu", vehicle: "Tata Nexon EV", plate: "KA-03-NE-4410", fuel: "ev", km: roadKm("Bengaluru", "Chennai"), ...base, note: "EV: one 25 min fast-charge stop included in timing." },
    { id: "r8", driverId: "me", from: "Ahmedabad", to: "Rajkot", date: d(2), time: "08:00", seats: 3, price: 220, pickup: "Iscon Cross Roads", drop: "Rajkot, Race Course", vehicle: "Honda City", plate: "GJ-01-AB-4821", fuel: "petrol", km: roadKm("Ahmedabad", "Rajkot"), ...base, note: "Going for a family event, happy to share the ride!" },
    { id: "rp1", driverId: "p4", from: "Ahmedabad", to: "Vadodara", date: d(-6), time: "09:00", seats: 3, price: 160, pickup: "Iscon", drop: "Alkapuri", vehicle: "Honda Amaze", plate: "GJ-05-ND-6034", fuel: "petrol", km: roadKm("Ahmedabad", "Vadodara"), ...base, status: "completed", note: "" },
  ];
  const requests: RideRequest[] = [
    { id: "q1", rideId: "r8", userId: "p6", seats: 1, status: "pending", message: "Hi! Going to Rajkot for a wedding, can I join? Light bag only.", reviewed: false },
    { id: "q2", rideId: "r8", userId: "p7", seats: 2, status: "pending", message: "Me and a friend, we can pick up from Iscon.", reviewed: false },
    { id: "q3", rideId: "rp1", userId: "me", seats: 1, status: "completed", message: "", reviewed: false },
  ];
  const pReviews: PReview[] = [
    { id: "seed1", aboutId: "p1", author: "Anjali T.", role: "driver", rating: 5, tags: ["Punctual", "Safe driver", "Matched the listing"], text: "Left on the dot and the fare was exactly as listed. Very smooth highway driving.", date: d(-12) },
    { id: "seed2", aboutId: "p1", author: "Rohit B.", role: "driver", rating: 5, tags: ["Clean car", "Fair fare"], text: "Spotless Creta, AC, no surprises on payment.", date: d(-30) },
    { id: "seed3", aboutId: "p1", author: "Sana M.", role: "driver", rating: 4, tags: ["Friendly"], text: "Great conversation. Arrived 20 min late due to traffic but he messaged ahead.", date: d(-45) },
    { id: "seed4", aboutId: "p2", author: "Meera K.", role: "driver", rating: 5, tags: ["Safe driver", "Comfortable ride"], text: "Felt completely safe. Perfect for women travelling alone.", date: d(-8) },
    { id: "seed5", aboutId: "p3", author: "Arjun S.", role: "driver", rating: 4, tags: ["Punctual"], text: "Good drive. Pickup point changed slightly but he told me early.", date: d(-20) },
    { id: "seed6", aboutId: "p4", author: "Hiral P.", role: "driver", rating: 5, tags: ["Friendly", "Fair fare", "Clean car"], text: "Lovely playlist, split tolls honestly.", date: d(-15) },
    { id: "seed7", aboutId: "p6", author: "Rahul M.", role: "passenger", rating: 5, tags: ["Punctual", "Friendly"], text: "Ready at pickup, paid right away.", date: d(-18) },
    { id: "seed8", aboutId: "me", author: "Neha D.", role: "driver", rating: 5, tags: ["Safe driver", "Punctual"], text: "Careful and calm on the highway.", date: d(-25) },
  ];
  return { people, rides, requests, pReviews };
};
