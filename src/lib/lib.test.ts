import { describe, expect, it } from "vitest";
import { decodePid } from "./obd";
import { parseMode03 } from "./dtc";
import { drivingScore, efficiency, suggestions } from "./analytics";
import { seed } from "./seed";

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
