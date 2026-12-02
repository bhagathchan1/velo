import type { Live } from "./types";

/** Decode a Mode 01 PID response (hex string like "41 0C 1A F8") into a value. */
export function decodePid(resp: string): { pid: string; value: number } | null {
  const b = resp.replace(/[^0-9A-Fa-f]/g, "").match(/.{2}/g)?.map((x) => parseInt(x, 16));
  if (!b || b[0] !== 0x41 || b.length < 3) return null;
  const pid = b[1].toString(16).toUpperCase().padStart(2, "0"); const A = b[2], B = b[3] ?? 0;
  switch (pid) {
    case "0C": return { pid, value: (A * 256 + B) / 4 };          // RPM
    case "0D": return { pid, value: A };                           // speed km/h
    case "05": return { pid, value: A - 40 };                      // coolant °C
    case "04": return { pid, value: (A * 100) / 255 };             // engine load %
    case "11": return { pid, value: (A * 100) / 255 };             // throttle %
    case "2F": return { pid, value: (A * 100) / 255 };             // fuel level %
    case "42": return { pid, value: (A * 256 + B) / 1000 };        // control module V
    case "0F": return { pid, value: A - 40 };                      // intake temp
    default: return null;
  }
}

export interface Feed { start(cb: (l: Live) => void): void; stop(): void; label: string; }

/** Realistic city/highway drive-cycle simulator so the app works with no hardware. */
export function createSimulator(faults: string[] = []): Feed {
  let timer: number | undefined; let t = 0; let speed = 0; let fuel = 62;
  return {
    label: "Simulator",
    start(cb) {
      timer = window.setInterval(() => {
        t++;
        const target = Math.max(0, 45 + 35 * Math.sin(t / 18) + 8 * Math.sin(t / 5));
        speed += (target - speed) * 0.2;
        const gear = Math.min(6, 1 + Math.floor(speed / 20));
        const rpm = speed < 1 ? 780 + Math.random() * 20 : 900 + (speed / gear) * 42 + Math.random() * 40;
        fuel = Math.max(3, fuel - 0.002);
        cb({
          speed: Math.round(speed), rpm: Math.round(rpm), coolant: Math.min(92, 60 + t * 0.6),
          load: Math.min(95, 20 + speed * 0.5 + Math.random() * 6), throttle: Math.min(90, 8 + speed * 0.4),
          fuelLevel: fuel, voltage: 13.9 + Math.random() * 0.3 - (faults.includes("P0562") ? 1.8 : 0),
          intake: 34 + Math.random() * 2, dtcs: faults, source: "simulator", ts: Date.now(),
        });
      }, 1000);
    },
    stop() { if (timer) clearInterval(timer); },
  };
}

/** Real hardware: BLE ELM327 adapters (Vgate iCar Pro, Veepeak BLE, etc.) via Web Bluetooth. */
export const bluetoothSupported = () => typeof navigator !== "undefined" && "bluetooth" in navigator;

export async function createBluetoothFeed(): Promise<Feed> {
  const nav = navigator as any;
  const dev = await nav.bluetooth.requestDevice({
    acceptAllDevices: true,
    optionalServices: [0xfff0, 0xffe0, "e7810a71-73ae-499d-8c15-faa9aef0c3f2", "0000fff0-0000-1000-8000-00805f9b34fb"],
  });
  const server = await dev.gatt.connect();
  let write: any, notify: any;
  for (const s of await server.getPrimaryServices()) {
    for (const c of await s.getCharacteristics()) {
      if (c.properties.notify && !notify) notify = c;
      if ((c.properties.write || c.properties.writeWithoutResponse) && !write) write = c;
    }
  }
  if (!write || !notify) throw new Error("No ELM327 serial characteristic found on this device");
  const dec = new TextDecoder(); let buf = ""; let resolver: ((s: string) => void) | null = null;
  await notify.startNotifications();
  notify.addEventListener("characteristicvaluechanged", (e: any) => {
    buf += dec.decode(e.target.value);
    if (buf.includes(">")) { const r = buf.replace(">", "").trim(); buf = ""; resolver?.(r); resolver = null; }
  });
  const send = (cmd: string) => new Promise<string>((res) => {
    resolver = res; write.writeValue(new TextEncoder().encode(cmd + "\r"));
    setTimeout(() => { if (resolver) { resolver = null; res(""); } }, 1500);
  });
  for (const c of ["ATZ", "ATE0", "ATL0", "ATSP0"]) await send(c);
  let running = false;
  return {
    label: dev.name ?? "OBD-II adapter",
    start(cb) {
      running = true;
      const live: Live = { speed: 0, rpm: 0, coolant: 0, load: 0, throttle: 0, fuelLevel: 0, voltage: 0, intake: 0, dtcs: [], source: "bluetooth", ts: 0 };
      (async () => {
        const map: Record<string, keyof Live> = { "0C": "rpm", "0D": "speed", "05": "coolant", "04": "load", "11": "throttle", "2F": "fuelLevel", "0F": "intake" };
        while (running) {
          for (const pid of Object.keys(map)) {
            const r = decodePid(await send("01" + pid)); if (r) (live as any)[map[pid]] = r.value;
          }
          const v = decodePid(await send("0142")); if (v) live.voltage = v.value;
          live.ts = Date.now(); cb({ ...live });
        }
      })();
    },
    stop() { running = false; try { dev.gatt.disconnect(); } catch { /* ignore */ } },
  };
}
export async function readBluetoothDtcs(feed: Feed): Promise<string[]> { void feed; return []; }
