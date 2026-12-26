/** Small drawing kit. Every scene is a pure function of time, so it loops cleanly and never drifts. The stage is 640 by 400. */
export type Draw = (x: CanvasRenderingContext2D, t: number, data?: unknown) => void;
export type Scene = { loop: number; still: number; alt: string; draw: Draw; load?: string };
export const C = { ink: "#181512", mute: "#8b8074", line: "#d9cdba", paper: "#fffdf9", accent: "#c4582d", teal: "#125f5c", gold: "#b8944c", soft: "#efe5d5" };
export const W = 640, H = 400, TAU = Math.PI * 2;
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (k: number) => { const v = cl(k); return v * v * v * (v * (v * 6 - 15) + 10); };
/** 0 before a, 1 after b, smooth in between. */
export const ramp = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Up between a and b, down again between c and d. */
export const pulse = (t: number, a: number, b: number, c: number, d: number) => ramp(t, a, b) * (1 - ramp(t, c, d));
export const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
export const box = (x: CanvasRenderingContext2D, l: number, t: number, w: number, h: number, r: number, f?: string, s?: string, lw = 1.5) => { if (w <= 0 || h <= 0) return; x.beginPath(); x.roundRect(l, t, w, h, Math.min(r, w / 2, h / 2)); if (f) { x.fillStyle = f; x.fill(); } if (s) { x.strokeStyle = s; x.lineWidth = lw; x.stroke(); } };
export const dot = (x: CanvasRenderingContext2D, a: number, b: number, r: number, f: string) => { if (r <= 0) return; x.fillStyle = f; x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); };
export const line = (x: CanvasRenderingContext2D, p: number[][], s: string, w = 2) => { x.strokeStyle = s; x.lineWidth = w; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
export const say = (x: CanvasRenderingContext2D, s: string, a: number, b: number, f = C.ink, size = 17, al: CanvasTextAlign = "left", weight = 500) => { x.fillStyle = f; x.font = `${weight} ${size}px "Avenir Next", "Figtree Variable", sans-serif`; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, a, b); };
export const fade = (x: CanvasRenderingContext2D, k: number, f: () => void) => { if (k <= 0.004) return; const o = x.globalAlpha; x.globalAlpha = o * cl(k); f(); x.globalAlpha = o; };
/** A paper card. The shadow is a few pale layers, much cheaper than a canvas blur. */
export const card = (x: CanvasRenderingContext2D, l: number, t: number, w: number, h: number, r = 16) => { for (let i = 5; i > 0; i--) box(x, l - i * 1.6, t + 5 - i * 0.6, w + i * 3.2, h + i * 2.4, r + i * 2, "rgba(24,21,18,.016)"); box(x, l, t, w, h, r, C.paper); };
export const curve = (x: CanvasRenderingContext2D, a: number, b: number, c: number, d: number, k: number, s: string, w = 2) => { const p: number[][] = []; const n = 40; for (let i = 0; i <= n * k; i++) { const u = i / n; p.push([mix(a, c, u), mix(b, d, ease(u))]); } if (p.length > 1) line(x, p, s, w); };
export const tick = (x: CanvasRenderingContext2D, a: number, b: number, k: number, f = C.teal) => { dot(x, a, b, 13 * ease(k), f); if (k > 0.6) fade(x, (k - 0.6) / 0.4, () => line(x, [[a - 5, b], [a - 1.5, b + 4], [a + 5.5, b - 4.5]], C.paper, 2.4)); };
export const cross = (x: CanvasRenderingContext2D, a: number, b: number, k: number, f = C.accent) => { dot(x, a, b, 13 * ease(k), f); if (k > 0.6) fade(x, (k - 0.6) / 0.4, () => { line(x, [[a - 4, b - 4], [a + 4, b + 4]], C.paper, 2.4); line(x, [[a + 4, b - 4], [a - 4, b + 4]], C.paper, 2.4); }); };
