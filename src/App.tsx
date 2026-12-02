import { NavLink, Route, Routes } from "react-router-dom";
import { useStore } from "./lib/store";
import Icon from "./components/Icon";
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

const tabs = [["/", "home", "Home"], ["/health", "health", "Health"], ["/documents", "docs", "Docs"], ["/social", "drives", "Drives"], ["/more", "more", "More"]];
export default function App() {
  const { s, set } = useStore();
  return (
    <>
      <header className="top">
        <span className="brand"><i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6l8 14 8-14" /></svg></i>VELO</span>
        <select aria-label="Active vehicle" value={s.activeId} onChange={(e) => set((x) => ({ ...x, activeId: e.target.value }))}>
          {s.vehicles.map((v) => <option key={v.id} value={v.id}>{v.make} {v.model} · {v.plate.slice(0, 5)}</option>)}
        </select>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} /><Route path="/health" element={<Health />} />
          <Route path="/documents" element={<Documents />} /><Route path="/stats" element={<Stats />} />
          <Route path="/more" element={<More />} /><Route path="/intelligence" element={<Intelligence />} />
          <Route path="/social" element={<Social />} /><Route path="/lifecycle" element={<Lifecycle />} />
          <Route path="/landscape" element={<Landscape />} /><Route path="/garage" element={<Garage />} /><Route path="/expenses" element={<Expenses />} />
          <Route path="/discover" element={<Discover />} /><Route path="/workshops" element={<Workshops />} /><Route path="/parts" element={<Parts />} />
          <Route path="/timeline" element={<Timeline />} /><Route path="/sos" element={<SOS />} />
        </Routes>
      </main>
      <nav className="bottom">
        {tabs.map(([to, ic, l]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}><Icon name={ic} />{l}</NavLink>)}
      </nav>
    </>
  );
}
