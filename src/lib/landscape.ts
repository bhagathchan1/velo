// Source: Velo_Vehicle_Lifecycle_Landscaping_Grid.xlsx (as of 6 Oct 2026). Pools overlap; not total sector GMV.
export interface Stage { n: number; name: string; sub: string; indiaBn: number; globalBn: number; basis: string; veloFeature: string; route: string; validate: string; }
export const STAGES: Stage[] = [
  { n: 1, name: "Discover & acquire", sub: "Research, finance, insure, buy", indiaBn: 3.39, globalBn: 7.49, basis: "28.27m FY26 new vehicles × 10% addressable × ₹1,200 per completed flow", veloFeature: "Compare cars, TCO calculator, finance & insurance quotes", route: "/lifecycle", validate: "OEM/dealer CFOs, aggregators, lenders, insurers" },
  { n: 2, name: "Onboard & identify", sub: "Vehicle identity, documents, consent", indiaBn: 15.9, globalBn: 5.81, basis: "249m active VAHAN vehicles × 8% reachable × ₹800/yr", veloFeature: "Digital garage, document center, consent manager", route: "/documents", validate: "VAHAN ecosystem, OEM digital teams, consent providers" },
  { n: 3, name: "Operate & understand", sub: "Health, usage, fuel/charge, guidance", indiaBn: 29.9, globalBn: 10.45, basis: "249m vehicles × 10% reachable × ₹1,200/yr", veloFeature: "OBD-II live health, stats, driving score, charger map", route: "/health", validate: "Private owners, fleets, OEM telematics, CPOs" },
  { n: 4, name: "Maintain, repair & protect", sub: "Service, parts, claims, roadside", indiaBn: 93.4, globalBn: 29.03, basis: "249m × 25% digitally addressable × ₹1,500/yr", veloFeature: "Service log, part SKU authenticity, manual-aware reminders", route: "/intelligence", validate: "Workshops, dealers, insurers, roadside providers" },
  { n: 5, name: "Transact & enhance", sub: "Tolls, parking, charging, accessories", indiaBn: 37.4, globalBn: 11.61, basis: "249m × 15% users × ₹1,000/yr", veloFeature: "FASTag/parking/charging spend tracking", route: "/stats", validate: "NETC issuers, parking operators, CPOs" },
  { n: 6, name: "Resell, transfer & retire", sub: "Valuation, resale, transfer, scrappage", indiaBn: 45.2, globalBn: 11.98, basis: "28.27m sales × 0.8 events × ₹2,000/event (assumption)", veloFeature: "Verified history, resale estimate, transfer & scrappage checklist", route: "/lifecycle", validate: "Used dealers, RTO agents, auctioneers, RVSFs" },
];
export const ROADMAP = [
  { stage: "Stage 1 — Landscape", text: "Size the opportunity: map India's connected-vehicle space and pressure-test the single-window, cross-OEM white space." },
  { stage: "Stage 2 — Empathise", text: "30+ conversations with multi-vehicle owners; find which capability they would pay for first." },
  { stage: "Stage 3 — Defend", text: "A working OBD-II → app pipeline demonstrating one core loop end to end (this app's Health layer)." },
];
export const CHARGERS = [
  { id: "ch1", name: "Tata Power · SG Highway", km: 0.8, status: "vacant", kw: 50, price: 16 },
  { id: "ch2", name: "ChargeZone · Iscon", km: 1.4, status: "occupied", kw: 60, price: 18 },
  { id: "ch3", name: "Ather Grid · Bopal", km: 2.1, status: "vacant", kw: 7.4, price: 14 },
  { id: "ch4", name: "Statiq · Prahlad Nagar", km: 3.6, status: "offline", kw: 30, price: 17 },
] as const;
