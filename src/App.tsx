import { NavLink, Route, Routes } from "react-router-dom";
import { useStore } from "./lib/store";
import { useState } from "react";
import Icon from "./components/Icon";
import Splash from "./components/Splash";
import { applyMode, getMode, type Mode } from "./lib/theme";
import Home from "./pages/Home";
import Health from "./pages/Health";
import Documents from "./pages/Documents";
import Stats from "./pages/Stats";
import More from "./pages/More";
import Intelligence from "./pages/Intelligence";
import Social from "./pages/Social";
import Lifecycle from "./pages/Lifecycle";
import Landscape from "./pages/Landscape";
import Garage from "./pages/Garage";
import Expenses from "./pages/Expenses";
import Discover from "./pages/Discover";
import Workshops from "./pages/Workshops";
import Parts from "./pages/Parts";
import Timeline from "./pages/Timeline";
import SOS from "./pages/SOS";
import Carpool from "./pages/Carpool";
import Ride from "./pages/Ride";
import Person from "./pages/Person";

const tabs = [["/", "home", "Home"], ["/health", "health", "Health"], ["/documents", "docs", "Docs"], ["/social", "drives", "Drives"], ["/more", "more", "More"]];
export default function App() {
  const { s, set } = useStore();
  const [mode, setMode] = useState<Mode>(getMode);
  const cycle = () => { const n: Mode = mode === "system" ? "light" : mode === "light" ? "dark" : "system"; setMode(n); applyMode(n); };
  return (
    <>
      <Splash />
      <header className="top">
        <span className="brand"><i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6l8 14 8-14" /></svg></i>VELO</span>
        <select aria-label="Active vehicle" value={s.activeId} onChange={(e) => set((x) => ({ ...x, activeId: e.target.value }))}>
          {s.vehicles.map((v) => <option key={v.id} value={v.id}>{v.make} {v.model} · {v.plate.slice(0, 5)}</option>)}
        </select>
        <button className="iconbtn" onClick={cycle} aria-label={`Theme: ${mode}. Tap to change`} title={`Theme: ${mode}`}><Icon name={mode === "light" ? "sun" : mode === "dark" ? "moon" : "auto"} size={18} /></button>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} /><Route path="/health" element={<Health />} />
          <Route path="/documents" element={<Documents />} /><Route path="/stats" element={<Stats />} />
          <Route path="/more" element={<More />} /><Route path="/intelligence" element={<Intelligence />} />
          <Route path="/social" element={<Social />} /><Route path="/lifecycle" element={<Lifecycle />} />
          <Route path="/landscape" element={<Landscape />} /><Route path="/garage" element={<Garage />} /><Route path="/expenses" element={<Expenses />} />
          <Route path="/discover" element={<Discover />} /><Route path="/workshops" element={<Workshops />} /><Route path="/parts" element={<Parts />} />
          <Route path="/timeline" element={<Timeline />} /><Route path="/sos" element={<SOS />} /><Route path="/carpool" element={<Carpool />} /><Route path="/ride/:id" element={<Ride />} /><Route path="/person/:id" element={<Person />} />
        </Routes>
      </main>
      <nav className="bottom">
        {tabs.map(([to, ic, l]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}><Icon name={ic} />{l}</NavLink>)}
      </nav>
    </>
  );
}
