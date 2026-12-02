export type FuelType = "petrol" | "diesel" | "cng" | "ev" | "hybrid";
export interface Vehicle {
  id: string; make: string; model: string; year: number; plate: string; fuel: FuelType;
  odometer: number; purchaseDate: string; purchasePrice: number; batteryKwh?: number; color: string;
}
export type DocType = "insurance" | "puc" | "rc" | "service" | "purchase" | "warranty" | "other";
export interface VehicleDoc {
  id: string; vehicleId: string; type: DocType; title: string; issuer: string;
  issued: string; expires?: string; amount?: number; notes?: string;
}
export interface FuelUp { id: string; vehicleId: string; date: string; odometer: number; litres: number; cost: number; full: boolean; }
export interface ChargeSession { id: string; vehicleId: string; date: string; odometer: number; kwh: number; cost: number; }
export interface ServiceRecord {
  id: string; vehicleId: string; date: string; odometer: number; workshop: string;
  items: string; cost: number; partSku?: string;
}
export interface Review { id: string; author: string; target: string; rating: number; text: string; date: string; }
export interface RouteGuide { id: string; title: string; author: string; km: number; mins: number; vibe: string; likes: number; notes: string; }
export interface TripSample { t: number; speed: number; rpm: number; }
export interface Trip { id: string; vehicleId: string; date: string; km: number; mins: number; hardBrakes: number; hardAccels: number; overspeedPct: number; }
export interface Live {
  speed: number; rpm: number; coolant: number; load: number; throttle: number; fuelLevel: number;
  voltage: number; intake: number; dtcs: string[]; source: "simulator" | "bluetooth"; ts: number;
}
export type ExpCat = "fuel" | "charging" | "service" | "insurance" | "toll" | "parking" | "accessory" | "fine" | "other";
export interface Expense { id: string; vehicleId: string; date: string; category: ExpCat; amount: number; note: string; }
export interface Booking { id: string; vehicleId: string; workshopId: string; date: string; service: string; est: number; }
export type LatLng = [number, number];
export interface Post {
  id: string; author: string; vehicle: string; title: string; caption: string; date: string;
  km: number; mins: number; route: LatLng[]; photos: string[]; kudos: number; kudosed: boolean;
  comments: { author: string; text: string }[]; tags: string[];
}
