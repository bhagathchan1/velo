import { NavLink, Route, Routes } from "react-router-dom";
import { useStore } from "./lib/store";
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

const tabs = [["/", "🏠", "Home"], ["/health", "🩺", "Health"], ["/documents", "📄", "Docs"], ["/stats", "📊", "Stats"], ["/more", "⋯", "More"]];
export default function App() {
  const { s, set } = useStore();
  return (
    <>
      <header className="top">
        <span className="logo">VELO</span>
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
          <Route path="/landscape" element={<Landscape />} /><Route path="/garage" element={<Garage />} />
        </Routes>
      </main>
      <nav className="bottom">
        {tabs.map(([to, ic, l]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}><span>{ic}</span>{l}</NavLink>)}
      </nav>
    </>
  );
}
