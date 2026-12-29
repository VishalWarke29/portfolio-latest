import { SH, Z, field, names } from "./shapes";
export const NG = matchMedia("(max-width:860px)").matches ? 30000 : 60000;
const cache = {};
export const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

export const rng = (n) => {
  let s = n;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
};
// Dots land where the light does not: denser on the shaded side of a softly domed solid.
export function solid(name) {
  if (cache[name]) return cache[name];
  const f = field(SH[name]),
    o = new Float32Array(NG * 4),
    r = rng(names.indexOf(name) * 97 + 11),
    at = (x, y) => f[Math.min(Z - 1, Math.max(0, y | 0)) * Z + Math.min(Z - 1, Math.max(0, x | 0))];
  let i = 0,
    g = 0;
  const lx = -0.5,
    ly = 0.62,
    lz = 0.6;
  while (i < NG && g++ < NG * 60) {
    const x = r() * Z,
      y = r() * Z,
      d = at(x, y);
    if (d > -0.004) continue;
    const e = 2.2,
      nx = at(x + e, y) - at(x - e, y),
      ny = -(at(x, y + e) - at(x, y - e)),
      q = Math.min(1, -d / 0.2),
      slope = Math.sqrt(Math.max(0, 1 - q * q)),
      l = Math.hypot(nx, ny) || 1,
      front = r() < 0.72 ? 1 : -1;
    const NX = (nx / l) * slope,
      NY = (ny / l) * slope,
      NZ = q * front,
      li = Math.max(0, NX * lx + NY * ly + NZ * lz);
    if (r() > 0.05 + 0.95 * (1 - li) ** 1.7) continue;
    const h = 0.05 + 0.24 * Math.sqrt(1 - (1 - q) * (1 - q));
    o[i * 4] = (x / Z - 0.5) * 2.5;
    o[i * 4 + 1] = -(y / Z - 0.5) * 2.5;
    o[i * 4 + 2] = h * front;
    o[i * 4 + 3] = r() < 0.2 ? 1 : 0;
    i++;
  }
  return (cache[name] = o);
}
export function text(s, tall) {
  const key = "t:" + s + tall;
  if (cache[key]) return cache[key];
  const c = document.createElement("canvas"),
    q = c.getContext("2d", { willReadFrequently: true }),
    L = tall && s.includes(" ") ? s.split(" ") : [s];
  q.font = "700 200px 'Unbounded Variable'";
  const w = Math.max(...L.map((l) => q.measureText(l).width));
  c.width = w + 20;
  c.height = L.length * 190 + 10;
  q.font = "700 200px 'Unbounded Variable'";
  q.textAlign = "center";
  L.forEach((l, i) => q.fillText(l, c.width / 2, 165 + i * 190));
  const d = q.getImageData(0, 0, c.width, c.height).data,
    o = new Float32Array(NG * 4),
    r = rng(7);
  let i = 0;
  while (i < NG) {
    const x = (r() * c.width) | 0,
      y = (r() * c.height) | 0;
    if (d[(y * c.width + x) * 4 + 3] < 128) continue;
    const k = (y % 190) / 190;
    if (r() > 0.35 + 0.65 * k) continue;
    o[i * 4] = ((x - c.width / 2) / c.width) * 2;
    o[i * 4 + 1] = (-(y - c.height / 2) / c.width) * 2;
    o[i * 4 + 2] = (r() - 0.5) * 0.05;
    o[i * 4 + 3] = r() < 0.16 ? 1 : 0;
    i++;
  }
  return (cache[key] = o);
}

// The drop that opens the page.
export function ball() {
  const o = new Float32Array(NG * 4),
    r = rng(5);
  for (let i = 0; i < NG; i++) {
    const a = r() * 6.283,
      c = r() * 2 - 1,
      q = Math.cbrt(r()) * 0.13,
      s = Math.sqrt(1 - c * c);
    o[i * 4] = q * s * Math.cos(a);
    o[i * 4 + 1] = q * s * Math.sin(a) + (c > 0 ? c * c * 0.1 : 0);
    o[i * 4 + 2] = q * c;
    o[i * 4 + 3] = r() < 0.16 ? 1 : 0;
  }
  return o;
}
