import type { LatLng } from "./types";

export const haversine = (a: LatLng, b: LatLng) => {
  const R = 6371, rad = Math.PI / 180, dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
};
export const routeKm = (r: LatLng[]) => r.reduce((a, p, i) => (i ? a + haversine(r[i - 1], p) : 0), 0);

/** Parse <trkpt lat lon> points from a GPX file. */
export function parseGpx(xml: string): LatLng[] {
  const out: LatLng[] = [];
  for (const m of xml.matchAll(/<trkpt[^>]*?lat="([-\d.]+)"[^>]*?lon="([-\d.]+)"/g)) out.push([+m[1], +m[2]]);
  return out;
}
/** Smooth synthetic route for demos (loop or out-and-back) around a centre point. */
export function syntheticRoute(seed: number, km = 20, centre: LatLng = [23.03, 72.52]): LatLng[] {
  const pts: LatLng[] = []; const n = 60; const r = km / 2 / Math.PI / 111;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const wob = 1 + 0.25 * Math.sin(t * 3 + seed) + 0.12 * Math.cos(t * 5 + seed * 2);
    pts.push([centre[0] + r * wob * Math.sin(t), centre[1] + (r * wob * Math.cos(t) * 1.15)]);
  }
  return pts;
}
/** Downscale an image file to a compact JPEG data URL so posts fit in localStorage. */
export function downscale(file: File, max = 720, q = 0.62): Promise<string> {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL("image/jpeg", q));
    };
    img.onerror = () => rej(new Error("Could not read image")); img.src = url;
  });
}
/** Placeholder scenery so seeded posts have photos without shipping binaries. */
export const scenery = (a: string, b: string, label: string) =>
  "data:image/svg+xml;utf8," + encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 260'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='400' height='260' fill='url(#g)'/><circle cx='310' cy='70' r='30' fill='#fff' opacity='.7'/><path d='M0 200 L90 120 L170 190 L260 110 L400 205 L400 260 L0 260Z' fill='#0b1220' opacity='.55'/><path d='M0 235 Q120 190 220 228 T400 215 L400 260 L0 260Z' fill='#0b1220' opacity='.8'/><text x='16' y='36' font-family='sans-serif' font-size='18' fill='#fff' opacity='.9'>${label}</text></svg>`);
