import type { ReactNode } from "react";
export const Card = ({ children }: { children: ReactNode }) => <div className="card">{children}</div>;
export const Pill = ({ tone, children }: { tone: string; children: ReactNode }) => <span className={`pill ${tone}`}>{children}</span>;
export const Bar = ({ pct }: { pct: number }) => <div className="bar"><i style={{ width: `${Math.max(0, Math.min(100, pct))}%` }} /></div>;
export function Spark({ data }: { data: number[] }) {
  if (data.length < 2) return null;
  const mn = Math.min(...data), mx = Math.max(...data), r = mx - mn || 1;
  const pts = data.map((d, i) => `${(i / (data.length - 1)) * 300},${55 - ((d - mn) / r) * 50}`).join(" ");
  return <svg className="spark" viewBox="0 0 300 60" preserveAspectRatio="none"><polyline points={pts} fill="none" stroke="var(--acc)" strokeWidth="2.5" /></svg>;
}
