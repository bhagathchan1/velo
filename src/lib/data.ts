export interface Car { id: string; name: string; type: "Hatchback" | "Sedan" | "SUV" | "EV"; price: number; mileage: number; unit: string; power: string; boot: number; ncap: number; seats: number; fuel: string; pros: string; cons: string; range?: number; }
export const CARS: Car[] = [
  { id: "c1", name: "Maruti Swift", type: "Hatchback", price: 850000, mileage: 24, unit: "km/l", power: "82 hp", boot: 265, ncap: 3, seats: 5, fuel: "petrol", pros: "Low running cost, huge service network", cons: "Tight rear seat" },
  { id: "c2", name: "Tata Punch", type: "SUV", price: 800000, mileage: 20, unit: "km/l", power: "86 hp", boot: 366, ncap: 5, seats: 5, fuel: "petrol", pros: "5-star safety, high ground clearance", cons: "Engine refinement" },
  { id: "c3", name: "Hyundai Creta", type: "SUV", price: 1500000, mileage: 17, unit: "km/l", power: "115 hp", boot: 433, ncap: 3, seats: 5, fuel: "petrol", pros: "Features, resale value", cons: "Pricey top trims" },
  { id: "c4", name: "Honda City", type: "Sedan", price: 1250000, mileage: 17.8, unit: "km/l", power: "121 hp", boot: 506, ncap: 4, seats: 5, fuel: "petrol", pros: "Refined engine, big boot", cons: "Fewer variants" },
  { id: "c5", name: "Toyota Innova Hycross", type: "SUV", price: 2000000, mileage: 21, unit: "km/l", power: "186 hp (hybrid)", boot: 300, ncap: 5, seats: 7, fuel: "hybrid", pros: "Family hauler, hybrid efficiency", cons: "Waiting period" },
  { id: "c6", name: "Mahindra XUV700", type: "SUV", price: 1900000, mileage: 14, unit: "km/l", power: "200 hp", boot: 240, ncap: 5, seats: 7, fuel: "diesel", pros: "Power, ADAS, features", cons: "Fuel cost" },
  { id: "c7", name: "Tata Nexon EV", type: "EV", price: 1550000, mileage: 7, unit: "km/kWh", power: "143 hp", boot: 350, ncap: 5, seats: 5, fuel: "ev", pros: "Low cost per km, 5-star safety", cons: "Fast-charging network gaps", range: 360 },
  { id: "c8", name: "MG Windsor EV", type: "EV", price: 1400000, mileage: 7.5, unit: "km/kWh", power: "134 hp", boot: 604, ncap: 5, seats: 5, fuel: "ev", pros: "Huge cabin, battery rental option", cons: "Brand service reach", range: 331 },
  { id: "c9", name: "Tata Tiago EV", type: "EV", price: 800000, mileage: 8.5, unit: "km/kWh", power: "74 hp", boot: 240, ncap: 4, seats: 5, fuel: "ev", pros: "Cheapest EV entry", cons: "Small battery", range: 250 },
  { id: "c10", name: "Maruti Dzire", type: "Sedan", price: 900000, mileage: 25, unit: "km/l", power: "82 hp", boot: 382, ncap: 5, seats: 5, fuel: "petrol", pros: "Efficient and affordable", cons: "Basic interior" },
  { id: "c11", name: "Hyundai Verna", type: "Sedan", price: 1300000, mileage: 18, unit: "km/l", power: "160 hp", boot: 528, ncap: 5, seats: 5, fuel: "petrol", pros: "Performance, features", cons: "Ride comfort firm" },
  { id: "c12", name: "Mahindra BE 6", type: "EV", price: 2000000, mileage: 6.8, unit: "km/kWh", power: "280 hp", boot: 455, ncap: 5, seats: 5, fuel: "ev", pros: "Quick, long range", cons: "Price", range: 500 },
];
export interface Workshop { id: string; name: string; type: "OEM" | "Multi-brand" | "EV specialist" | "Tyre & battery"; area: string; km: number; rating: number; reviews: number; labour: number; services: string[]; open: string; }
export const WORKSHOPS: Workshop[] = [
  { id: "w1", name: "Honda Cars Ahmedabad", type: "OEM", area: "SG Highway", km: 3.2, rating: 4.4, reviews: 612, labour: 900, services: ["Periodic service", "AC service", "Brake pads", "Wheel alignment"], open: "9am–7pm" },
  { id: "w2", name: "Tata Motors SG Highway", type: "OEM", area: "SG Highway", km: 2.1, rating: 4.2, reviews: 840, labour: 850, services: ["Periodic service", "EV battery check", "Brake fluid", "AC service"], open: "9am–7pm" },
  { id: "w3", name: "Bosch Car Service", type: "Multi-brand", area: "Satellite", km: 5.4, rating: 4.6, reviews: 310, labour: 750, services: ["Periodic service", "Diagnostics", "Clutch", "Suspension"], open: "10am–7pm" },
  { id: "w4", name: "GoMechanic Hub", type: "Multi-brand", area: "Bopal", km: 4.0, rating: 4.1, reviews: 1480, labour: 600, services: ["Periodic service", "Denting & painting", "Wheel alignment", "AC service"], open: "9am–8pm" },
  { id: "w5", name: "VoltCare EV Garage", type: "EV specialist", area: "Prahlad Nagar", km: 1.7, rating: 4.7, reviews: 96, labour: 950, services: ["EV battery check", "HV diagnostics", "Brake service", "Software update"], open: "10am–6pm" },
  { id: "w6", name: "Tyre Planet", type: "Tyre & battery", area: "Iscon", km: 2.8, rating: 4.3, reviews: 405, labour: 300, services: ["New tyres", "Wheel balancing", "Battery replacement", "Nitrogen fill"], open: "8am–9pm" },
  { id: "w7", name: "AutoFix Pro", type: "Multi-brand", area: "Thaltej", km: 3.6, rating: 3.9, reviews: 221, labour: 550, services: ["Periodic service", "Clutch", "Suspension", "Denting & painting"], open: "9am–7pm" },
];
export interface Part { sku: string; name: string; brand: string; fits: string; mrp: number; genuine: boolean; }
export const PARTS: Part[] = [
  { sku: "HON-15400-PLM", name: "Oil filter", brand: "Honda Genuine", fits: "Honda City 2020+", mrp: 320, genuine: true },
  { sku: "HON-17220-5AA", name: "Air filter", brand: "Honda Genuine", fits: "Honda City 2020+", mrp: 780, genuine: true },
  { sku: "HON-45022-T9A", name: "Front brake pads", brand: "Honda Genuine", fits: "Honda City 2020+", mrp: 2650, genuine: true },
  { sku: "TAT-BP-NEXEV", name: "Brake pads (EV)", brand: "Tata Genuine", fits: "Nexon EV", mrp: 2200, genuine: true },
  { sku: "TAT-CAB-NEX", name: "Cabin filter", brand: "Tata Genuine", fits: "Nexon / Nexon EV", mrp: 540, genuine: true },
  { sku: "BOS-SP-FR7", name: "Spark plug (set of 4)", brand: "Bosch", fits: "Most 1.5L petrol", mrp: 1100, genuine: true },
  { sku: "MOB-5W30-3L", name: "Engine oil 5W-30 3L", brand: "Mobil 1", fits: "Petrol cars", mrp: 2400, genuine: true },
  { sku: "EXI-NS40", name: "Battery 12V 35Ah", brand: "Exide", fits: "Hatch/Sedan", mrp: 5200, genuine: true },
  { sku: "FAKE-0001", name: "Oil filter (flagged)", brand: "Unknown", fits: "Various", mrp: 120, genuine: false },
];
export const TIPS = [
  "Tyre pressure drops ~1 psi per 10°C fall in temperature, so check monthly.",
  "Keep an EV between 20–80% for daily use to slow battery ageing.",
  "Smooth acceleration can improve mileage by up to 15%.",
  "Replace wiper blades before the monsoon.",
  "Rotate tyres every 8,000–10,000 km for even wear.",
  "A weak 12V battery is the top cause of 'EV won't start' calls.",
  "Don't ignore a blinking check-engine light; it signals an active misfire.",
  "Carry a puncture kit and a portable inflator on highway trips.",
];
