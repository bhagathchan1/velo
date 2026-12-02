import { Link } from "react-router-dom";
import { ROADMAP, STAGES } from "../lib/landscape";
import { Bar, Card } from "../components/ui";

export default function Landscape() {
  const max = Math.max(...STAGES.map((x) => x.indiaBn));
  return (
    <>
      <div><h2>Research · as of 6 Oct 2026</h2><h1>Lifecycle landscape</h1></div>
      <span className="mut">India annual Velo-relevant pools by lifecycle stage (₹ bn base). Pools overlap and are not total sector GMV.</span>
      {STAGES.map((x) => <Card key={x.n}><div className="stage"><b>{x.n}. {x.name}</b><br /><span className="mut">{x.sub}</span></div>
        <div className="row"><span>India ₹{x.indiaBn}bn</span><span className="mut">Global ${x.globalBn}bn</span></div><Bar pct={(x.indiaBn / max) * 100} />
        <span className="mut">{x.basis}</span><span>Velo: <Link className="link" to={x.route}>{x.veloFeature}</Link></span>
        <span className="mut">Validate with: {x.validate}</span></Card>)}
      <h2>Course roadmap</h2>
      {ROADMAP.map((r) => <Card key={r.stage}><b>{r.stage}</b><span className="mut">{r.text}</span></Card>)}
    </>
  );
}
