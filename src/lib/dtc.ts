export interface DtcInfo { code: string; title: string; plain: string; severity: "info" | "warn" | "critical"; action: string; }
export const DTC_DB: Record<string, DtcInfo> = {
  P0300: { code: "P0300", title: "Random misfire", plain: "The engine is misfiring in one or more cylinders, so it may shake or feel weak.", severity: "critical", action: "Avoid hard driving; get spark plugs and coils checked soon." },
  P0420: { code: "P0420", title: "Catalyst efficiency low", plain: "The catalytic converter is not cleaning exhaust as well as it should.", severity: "warn", action: "Usually safe to drive short-term; book an emissions check." },
  P0171: { code: "P0171", title: "Fuel mixture too lean", plain: "The engine is getting too much air or too little fuel. Often a small air leak or dirty sensor.", severity: "warn", action: "Check air filter and intake hoses; clean the MAF sensor." },
  P0128: { code: "P0128", title: "Coolant temp too low", plain: "The engine is not reaching normal temperature, typically a stuck-open thermostat.", severity: "info", action: "Fuel economy may dip; replace thermostat at next service." },
  P0562: { code: "P0562", title: "System voltage low", plain: "Electrical voltage is below normal. The battery or alternator may be weak.", severity: "warn", action: "Test battery and alternator before it leaves you stranded." },
  P0113: { code: "P0113", title: "Intake air temp sensor high", plain: "The sensor that measures incoming air temperature is reading unusually high.", severity: "info", action: "Inspect the sensor connector; low urgency." },

  P0301: { code: "P0301", title: "Cylinder 1 misfire", plain: "Cylinder 1 is not firing properly, causing rough running.", severity: "critical", action: "Check spark plug and ignition coil for cylinder 1." },
  P0302: { code: "P0302", title: "Cylinder 2 misfire", plain: "Cylinder 2 is not firing properly.", severity: "critical", action: "Check spark plug and ignition coil for cylinder 2." },
  P0172: { code: "P0172", title: "Fuel mixture too rich", plain: "Too much fuel or too little air, which wastes fuel and can foul plugs.", severity: "warn", action: "Inspect air filter, injectors and O2 sensors." },
  P0101: { code: "P0101", title: "Mass airflow sensor range", plain: "The airflow sensor readings look out of expected range.", severity: "warn", action: "Clean or replace MAF sensor." },
  P0102: { code: "P0102", title: "MAF sensor low input", plain: "Airflow sensor signal is too low.", severity: "warn", action: "Check wiring and sensor." },
  P0130: { code: "P0130", title: "O2 sensor circuit (B1S1)", plain: "The oxygen sensor before the catalytic converter is not responding properly.", severity: "warn", action: "Replace O2 sensor if it is old (>80,000 km)." },
  P0133: { code: "P0133", title: "O2 sensor slow response", plain: "The oxygen sensor reacts slowly, hurting fuel economy.", severity: "warn", action: "Replace the oxygen sensor." },
  P0135: { code: "P0135", title: "O2 sensor heater fault", plain: "The oxygen sensor heater circuit is faulty.", severity: "info", action: "Replace sensor at next service." },
  P0401: { code: "P0401", title: "EGR flow insufficient", plain: "The exhaust gas recirculation system is not flowing enough.", severity: "warn", action: "Clean EGR valve and passages." },
  P0440: { code: "P0440", title: "EVAP system fault", plain: "Fuel vapour system leak, commonly a loose or faulty fuel cap.", severity: "info", action: "Tighten or replace the fuel cap and re-check." },
  P0455: { code: "P0455", title: "EVAP large leak", plain: "A large leak in the fuel vapour system.", severity: "info", action: "Check fuel cap, hoses and purge valve." },
  P0507: { code: "P0507", title: "Idle speed high", plain: "Engine idles faster than it should.", severity: "info", action: "Clean throttle body; check for vacuum leaks." },
  P0011: { code: "P0011", title: "Cam timing advanced", plain: "Variable valve timing is off, often due to low or dirty oil.", severity: "warn", action: "Change oil; check VVT solenoid." },
  P0016: { code: "P0016", title: "Crank/cam correlation", plain: "Crankshaft and camshaft positions disagree, possibly a stretched timing chain.", severity: "critical", action: "Stop driving long distances; inspect timing chain/belt." },
  P0087: { code: "P0087", title: "Fuel rail pressure low", plain: "Fuel pressure is too low, so the engine may stall or lose power.", severity: "critical", action: "Check fuel filter and pump." },
  P0299: { code: "P0299", title: "Turbo underboost", plain: "The turbo is not delivering expected pressure (diesel/turbo petrol).", severity: "warn", action: "Inspect hoses, intercooler and turbo actuator." },
  P0335: { code: "P0335", title: "Crankshaft sensor fault", plain: "The sensor that tracks engine rotation is failing; the car may not start.", severity: "critical", action: "Replace crankshaft position sensor." },
  P0340: { code: "P0340", title: "Camshaft sensor fault", plain: "Camshaft position sensor is faulty.", severity: "warn", action: "Replace sensor." },
  P0500: { code: "P0500", title: "Vehicle speed sensor", plain: "Speed signal is unreliable; speedometer or gearbox may misbehave.", severity: "warn", action: "Check speed sensor and wiring." },
  P0600: { code: "P0600", title: "Control module comms", plain: "Computers in the car are having trouble talking to each other.", severity: "warn", action: "Diagnostic scan at a workshop." },
  P0700: { code: "P0700", title: "Transmission fault", plain: "The gearbox computer has logged a fault.", severity: "warn", action: "Read gearbox codes; check fluid." },
  P0741: { code: "P0741", title: "Torque converter clutch", plain: "Automatic gearbox torque converter is slipping.", severity: "warn", action: "Check ATF; service gearbox." },
  P0A80: { code: "P0A80", title: "Hybrid/EV battery degraded", plain: "One or more cells of the high-voltage battery are weak.", severity: "critical", action: "Contact the OEM service centre; battery may be under warranty." },
  P0AA6: { code: "P0AA6", title: "HV isolation fault", plain: "Possible leakage in the high-voltage system.", severity: "critical", action: "Do not touch HV components; tow to authorised EV service." },
  C0035: { code: "C0035", title: "Wheel speed sensor", plain: "ABS wheel speed sensor fault; ABS/traction control may be disabled.", severity: "warn", action: "Inspect wheel sensor and wiring." },
  B0001: { code: "B0001", title: "Airbag circuit", plain: "Driver airbag circuit fault; airbag may not deploy.", severity: "critical", action: "Get SRS system checked immediately." },
  U0100: { code: "U0100", title: "Lost comms with ECM", plain: "Other modules cannot talk to the engine computer.", severity: "critical", action: "Check battery, fuses and CAN wiring." },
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
