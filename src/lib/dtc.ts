export interface DtcInfo { code: string; title: string; plain: string; severity: "info" | "warn" | "critical"; action: string; }
export const DTC_DB: Record<string, DtcInfo> = {
  P0300: { code: "P0300", title: "Random misfire", plain: "The engine is misfiring in one or more cylinders, so it may shake or feel weak.", severity: "critical", action: "Avoid hard driving; get spark plugs and coils checked soon." },
  P0420: { code: "P0420", title: "Catalyst efficiency low", plain: "The catalytic converter is not cleaning exhaust as well as it should.", severity: "warn", action: "Usually safe to drive short-term; book an emissions check." },
  P0171: { code: "P0171", title: "Fuel mixture too lean", plain: "The engine is getting too much air or too little fuel. Often a small air leak or dirty sensor.", severity: "warn", action: "Check air filter and intake hoses; clean the MAF sensor." },
  P0128: { code: "P0128", title: "Coolant temp too low", plain: "The engine is not reaching normal temperature, typically a stuck-open thermostat.", severity: "info", action: "Fuel economy may dip; replace thermostat at next service." },
  P0562: { code: "P0562", title: "System voltage low", plain: "Electrical voltage is below normal. The battery or alternator may be weak.", severity: "warn", action: "Test battery and alternator before it leaves you stranded." },
  P0113: { code: "P0113", title: "Intake air temp sensor high", plain: "The sensor that measures incoming air temperature is reading unusually high.", severity: "info", action: "Inspect the sensor connector; low urgency." },
  P0505: { code: "P0505", title: "Idle control fault", plain: "The engine idle speed is not being controlled correctly.", severity: "info", action: "Clean throttle body." },
};
export function decodeDtc(code: string): DtcInfo {
  return DTC_DB[code] ?? { code, title: "Unrecognised code", plain: "Velo does not have a plain-language entry for this code yet. Note it and ask a workshop.", severity: "info", action: "Share the code with your mechanic." };
}
/** Decode raw OBD-II mode 03 response bytes (e.g. "43 01 33 00 00 00 00") into DTC strings. */
export function parseMode03(resp: string): string[] {
  const bytes = resp.replace(/[^0-9A-Fa-f]/g, "").match(/.{2}/g)?.map((b) => parseInt(b, 16)) ?? [];
  const data = bytes[0] === 0x43 ? bytes.slice(1) : bytes;
  const out: string[] = [];
  for (let i = 0; i + 1 < data.length; i += 2) {
    const a = data[i], b = data[i + 1];
    if (a === 0 && b === 0) continue;
    const sys = ["P", "C", "B", "U"][(a >> 6) & 3];
    out.push(`${sys}${((a >> 4) & 3).toString(16)}${(a & 15).toString(16)}${b.toString(16).padStart(2, "0")}`.toUpperCase());
  }
  return out;
}
