import { describe, expect, it } from "vitest";
import { decodePid } from "./obd";
import { parseMode03 } from "./dtc";
import { drivingScore, efficiency, suggestions } from "./analytics";
import { seed } from "./seed";
import { fairLabel, fareBreakdown, roadKm, trustScore, durationMins } from "./carpool";

describe("obd", () => {
  it("decodes rpm, speed, coolant", () => {
    expect(decodePid("41 0C 1A F8")?.value).toBe(1726);
    expect(decodePid("41 0D 3C")?.value).toBe(60);
    expect(decodePid("41 05 7B")?.value).toBe(83);
  });
  it("parses DTCs", () => expect(parseMode03("43 01 33 04 20 00 00")).toEqual(["P0133", "P0420"]));
});
describe("analytics", () => {
  it("computes efficiency with full-tank method", () => {
    const s = seed(); const e = efficiency(s.fuelUps.filter((f) => f.vehicleId === "v1"))!; expect(e).toBeGreaterThan(14); expect(e).toBeLessThan(20);
    expect(efficiency([{ id: "a", vehicleId: "x", date: "", odometer: 1000, litres: 0, cost: 0, full: true }, { id: "b", vehicleId: "x", date: "", odometer: 1400, litres: 20, cost: 0, full: true }])).toBe(20);
  });
  it("scores perfect driving 100 and penalises harsh events", () => {
    expect(drivingScore([])).toBe(100);
    expect(drivingScore([{ id: "", vehicleId: "", date: "", km: 100, mins: 90, hardBrakes: 10, hardAccels: 10, overspeedPct: 10 }])).toBeLessThan(80);
  });
  it("flags expiring insurance", () => {
    const s = seed(); const out = suggestions(s.vehicles[0], s.docs.filter((d) => d.vehicleId === "v1"), s.service);
    expect(out.some((x) => /insurance/i.test(x.title))).toBe(true);
  });
});

describe("carpool", () => {
  it("estimates intercity distance sensibly", () => { const k = roadKm("Ahmedabad", "Mumbai"); expect(k).toBeGreaterThan(450); expect(k).toBeLessThan(600); });
  it("shares costs across driver and passengers", () => {
    const f = fareBreakdown(500, "petrol", 3); expect(f.total).toBe(3600); expect(f.perSeat).toBe(900);
    expect(fairLabel(1500, 900).ok).toBe(false); expect(fairLabel(800, 900).ok).toBe(true);
  });
  it("scores verified, well-reviewed drivers higher than new ones", () => {
    const all = { phone: true, email: true, id: true, vehicle: true, insurance: true }, none = { phone: true, email: false, id: false, vehicle: false, insurance: false };
    expect(trustScore(all, 4.9, 100, 100)).toBeGreaterThan(85); expect(trustScore(none, 0, 0, 0)).toBeLessThan(30);
  });
  it("adds break time for long trips", () => expect(durationMins(500)).toBeGreaterThan((500 / 58) * 60));
});
