import type { ReactNode } from "react";
export const Card = ({ children }: { children: ReactNode }) => <div className="card">{children}</div>;
export const Pill = ({ tone, children }: { tone: string; children: ReactNode }) => <span className={`pill ${tone}`}>{children}</span>;
export const Bar = ({ pct }: { pct: number }) => <div className="bar"><i style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} /></div>;
export function Spark({ data }: { data: number[] }) {
  if (data.length < 2) return null;
  const mn = Math.min(...data), mx = Math.max(...data), r = mx - mn || 1;
  const pts = data.map((d, i) => `${(i / (data.length - 1)) * 300},${55 - ((d - mn) / r) * 50}`).join(" ");
  return <svg className="spark" viewBox="0 0 300 60" preserveAspectRatio="none"><polyline points={pts} fill="none" style={{ stroke: "var(--acc)" }} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

import type { LatLng } from "../lib/types";
/** Route drawn as an SVG polyline (no external map tiles, works offline). */
export function RouteMap({ route, height = 150 }: { route: LatLng[]; height?: number }) {
  if (route.length < 2) return <div className="mapbox" style={{ height }}><span className="mut">No route recorded</span></div>;
  const lats = route.map((p) => p[0]), lngs = route.map((p) => p[1]);
  const minLa = Math.min(...lats), maxLa = Math.max(...lats), minLn = Math.min(...lngs), maxLn = Math.max(...lngs);
  const k = Math.cos(((minLa + maxLa) / 2) * Math.PI / 180);
  const w = (maxLn - minLn) * k || 1e-6, h = maxLa - minLa || 1e-6, sc = 280 / Math.max(w, h * 1.9);
  const X = (ln: number) => 160 + ((ln - (minLn + maxLn) / 2) * k) * sc, Y = (la: number) => 75 - (la - (minLa + maxLa) / 2) * sc;
  const pts = route.map((p) => `${X(p[1]).toFixed(1)},${Y(p[0]).toFixed(1)}`).join(" ");
  const s = route[0], e = route[route.length - 1];
  return (
    <svg className="mapbox" viewBox="0 0 320 150" style={{ height }} role="img" aria-label="Route map">
      <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff8a3d" /><stop offset="1" stopColor="#fc4c02" /></linearGradient><filter id="gl"><feGaussianBlur stdDeviation="3" /></filter><pattern id="gr" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" style={{ stroke: "var(--mapgrid)" }} strokeWidth=".6" /></pattern></defs>
      <rect width="320" height="150" style={{ fill: "var(--mapbg)" }} /><rect width="320" height="150" fill="url(#gr)" />
      <polyline points={pts} fill="none" stroke="#fc4c02" strokeOpacity=".55" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" filter="url(#gl)" /><polyline points={pts} fill="none" stroke="url(#rg)" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={X(s[1])} cy={Y(s[0])} r="7" fill="#34d399" fillOpacity=".3" /><circle cx={X(s[1])} cy={Y(s[0])} r="4" fill="#34d399" stroke="#fff" strokeWidth="1.5" /><circle cx={X(e[1])} cy={Y(e[0])} r="7" fill="#fff" fillOpacity=".25" /><circle cx={X(e[1])} cy={Y(e[0])} r="4" fill="#f87171" stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}
