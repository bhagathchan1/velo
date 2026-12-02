import { useEffect, useRef, useState } from "react";
import { useStore } from "../lib/store";
import { bluetoothSupported, createBluetoothFeed, createSimulator, type Feed } from "../lib/obd";
import { decodeDtc, parseMode03 } from "../lib/dtc";
import type { Live } from "../lib/types";
import { Bar, Card, Pill, Spark } from "../components/ui";

export default function Health() {
  const { s, vehicle: v } = useStore();
  const [live, setLive] = useState<Live | null>(null);
  const [hist, setHist] = useState<number[]>([]);
  const [fault, setFault] = useState(false);
  const [err, setErr] = useState("");
  const [label, setLabel] = useState("");
  const feed = useRef<Feed | null>(null);
  const [raw, setRaw] = useState("43 02 01 33 04 20");

  const stop = () => { feed.current?.stop(); feed.current = null; setLabel(""); };
  const begin = (f: Feed) => {
    stop(); feed.current = f; setLabel(f.label); setHist([]);
    f.start((l) => { setLive(l); setHist((h) => [...h.slice(-59), l.speed]); });
  };
  useEffect(() => stop, []);
  useEffect(() => { if (feed.current?.label === "Simulator") begin(createSimulator(fault ? ["P0171", "P0562"] : [])); }, [fault]); // eslint-disable-line

  const connectBt = async () => {
    setErr("");
    if (!s.consent.obd) return setErr("Enable OBD consent in Garage → Consent first.");
    try { begin(await createBluetoothFeed()); } catch (e: any) { setErr(e.message ?? String(e)); }
  };
  const dtcs = live?.dtcs ?? [];
  return (
    <>
      <div><h2>Layer 01</h2><h1>Vehicle health</h1></div>
      <Card>
        <div className="row"><b>OBD-II connection</b><Pill tone={label ? "ok" : "soon"}>{label || "Disconnected"}</Pill></div>
        <div className="row">
          <button onClick={() => begin(createSimulator(fault ? ["P0171", "P0562"] : []))}>Start simulator</button>
          <button className="ghost" onClick={connectBt} disabled={!bluetoothSupported()}>Connect adapter</button>
          <button className="ghost" onClick={stop}>Stop</button>
        </div>
        {!bluetoothSupported() && <span className="mut">Web Bluetooth needs Chrome/Edge (Android or desktop). Simulator works everywhere.</span>}
        {err && <span className="bad">{err}</span>}
        <label><span><input type="checkbox" style={{ width: "auto" }} checked={fault} onChange={(e) => setFault(e.target.checked)} /> Simulate faults (demo)</span></label>
      </Card>
      {live ? (
        <>
          <div className="gauge">
            <div><b>{live.speed}</b><span className="mut">km/h</span></div>
            <div><b>{Math.round(live.rpm)}</b><span className="mut">rpm</span></div>
            <div><b>{Math.round(live.coolant)}°</b><span className="mut">coolant</span></div>
            <div><b>{Math.round(live.load)}%</b><span className="mut">engine load</span></div>
            <div><b className={live.voltage < 12.4 ? "bad" : ""}>{live.voltage.toFixed(1)}</b><span className="mut">volts</span></div>
            <div><b>{Math.round(live.throttle)}%</b><span className="mut">throttle</span></div>
          </div>
          <Card><span className="mut">Speed (last 60 s)</span><Spark data={hist} />
            {v.fuel !== "ev" && <><span className="mut">Fuel level {Math.round(live.fuelLevel)}%</span><Bar pct={live.fuelLevel} /></>}</Card>
        </>
      ) : <Card><span className="mut">Start the simulator, or plug a Bluetooth ELM327 adapter into the OBD-II port and tap Connect.</span></Card>}
      <h2>Diagnostic trouble codes</h2>
      <div className="list">
        {dtcs.length === 0 && <div className="item"><b className="ok">No active fault codes</b></div>}
        {dtcs.map((c) => { const i = decodeDtc(c); return (
          <div className="item" key={c}><div className="row"><b>{i.code} · {i.title}</b><Pill tone={i.severity}>{i.severity}</Pill></div>
            <span>{i.plain}</span><span className="mut">→ {i.action}</span></div>); })}
      </div>
      <Card><b>Decode a raw code response</b>
        <input value={raw} onChange={(e) => setRaw(e.target.value)} aria-label="Raw mode 03 response" />
        {parseMode03(raw).map((c) => <span key={c}><b>{c}</b> — {decodeDtc(c).plain}</span>)}</Card>
    </>
  );
}
