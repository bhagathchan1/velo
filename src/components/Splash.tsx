import { useEffect, useState } from "react";

const seen = () => { try { return sessionStorage.getItem("velo.splash") === "1"; } catch { return false; } };
export default function Splash() {
  const [show, setShow] = useState(!seen());
  const [skip, setSkip] = useState(false);
  useEffect(() => {
    if (!show) return;
    try { sessionStorage.setItem("velo.splash", "1"); } catch { /* ignore */ }
    const t = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(t);
  }, [show]);
  if (!show) return null;
  return (
    <div className={`splash${skip ? " skip" : ""}`} role="presentation" onClick={() => { setSkip(true); setTimeout(() => setShow(false), 260); }}>
      <div className="mark"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6l8 14 8-14" /></svg></div>
      <div className="word">VELO</div>
      <div className="tag">The single window for everything about your vehicle.</div>
      <div className="load"><i /></div>
    </div>
  );
}
