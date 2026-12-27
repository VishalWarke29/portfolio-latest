import { C, TAU, box, card, cl, cross, curve, dot, ease, fade, line, mix, pulse, ramp, rnd, say, tick, type Scene } from "./kit";

type Fr = [number, number, number, number, number, [number, number, number][]];
/** Highway Planner: a real recorded run, played back. */
export const highway: Scene = { loop: 1e6, still: 9, load: "/planner-run.json", alt: "Top view of a highway. The orange car follows traffic and changes lanes by itself, from a recorded run.", draw: (x, time, data) => {
  const F = (data as { frames: Fr[] } | undefined)?.frames, S = 20, Y = (y: number) => 200 - (y - 3.7) * S, ox = 210; box(x, 0, Y(9.6), 640, 13.4 * S, 0, "#2a2622"); if (!F) return;
  const t = time % ((F.length - 2) / 10), i = Math.min(F.length - 2, Math.floor(t * 10)), f = t * 10 - i, A = F[i], B = F[i + 1], ex = mix(A[0], B[0], f), ey = mix(A[1], B[1], f);
  for (const l of [1.85, 5.55]) for (let m = -(ex % 12) - 24; m * S + ox < 700; m += 12) box(x, m * S + ox, Y(l) - 1.5, 5 * S, 3, 1.5, "#8b8074"); box(x, 0, Y(9.25) - 1.5, 640, 3, 0, "#d9cdba"); box(x, 0, Y(-1.85) - 1.5, 640, 3, 0, "#d9cdba");
  const car = (a: number, b: number, yaw: number, c: string) => { x.save(); x.translate(a, b); x.rotate(-yaw); box(x, -2.4 * S, -0.95 * S, 4.8 * S, 1.9 * S, 0.55 * S, c); box(x, -0.3 * S, -0.72 * S, 1.2 * S, 1.44 * S, 0.3 * S, "rgba(24,21,18,.45)"); x.restore(); };
  const tr: number[][] = []; for (let j = Math.max(0, i - 24); j <= i; j++) tr.push([(F[j][0] - ex) * S + ox - 40, Y(F[j][1])]); if (tr.length > 1) fade(x, 0.55, () => line(x, tr, C.accent, 5));
  const nx = new Map(B[5].map((o) => [o[0], o])); for (const o of A[5]) { const q = nx.get(o[0]); car((q ? mix(o[1], q[1], f) : o[1]) * S + ox, Y(o[2] * 3.7), 0, o[0] % 2 ? "#5f8f8b" : "#cdb27c"); } car(ox, Y(ey), mix(A[2], B[2], f), C.accent);
} };

/** FlowGate: the same traffic, two sets of rules. */
export const flowgate: Scene = { loop: 10, still: 6.6, alt: "Traffic passes a gate. When a rule is edited, the records whose answer changes are circled.", draw: (x, t) => {
  const N = 54, D = 5, ed = pulse(t, 4, 4.6, 9.2, 9.8); card(x, 262, 62, 116, 276, 18);
  for (let r = 0; r < 6; r++) { const Y = 92 + r * 43; const c = r === 3 ? C.gold : r % 3 === 0 ? C.accent : C.teal; box(x, 280, Y, r === 3 ? mix(80, 40, ed) : 80, 14, 7, c); if (r === 3) fade(x, ed, () => box(x, 324, Y, 36, 14, 7, C.accent)); }
  for (let i = 0; i < N; i++) { const p = ((t / D + i / N) % 1 + 1) % 1, lane = Math.floor(rnd(i) * 11), Y = 72 + lane * 25.6, kind = rnd(i + 300), at = (((t - (p - 0.5) * D) % 10) + 10) % 10, edited = at > 4.2 && at < 9.4, flips = kind > 0.72, bad = kind < 0.2 || (flips && edited), X = p < 0.5 ? mix(20, 262, p / 0.5) : mix(378, 620, (p - 0.5) / 0.5), k = (p - 0.5) / 0.5;
    if (p < 0.5) fade(x, cl(p * 14), () => dot(x, X, Y, 5, C.mute)); else if (!bad) fade(x, cl((1 - p) * 14), () => dot(x, X, Y, 5, C.teal)); else fade(x, 1 - ramp(k, 0.3, 0.75), () => { dot(x, 378 + k * 110, Y, 5, C.accent); if (flips) { x.strokeStyle = C.gold; x.lineWidth = 2.5; x.beginPath(); x.arc(378 + k * 110, Y, 11, 0, TAU); x.stroke(); } }); }
  fade(x, ed, () => { box(x, 226, 352, 188, 34, 17, C.gold); say(x, "Rule edited", 320, 370, C.paper, 16, "center", 600); });
} };

/** EventFlow: each file once, whatever happens. */
export const eventflow: Scene = { loop: 9, still: 5.4, alt: "Files arrive on a line. A repeat is skipped, a broken one goes to a side tray, the rest become rows.", draw: (x, t) => {
  const file = (a: number, b: number, c: string, k = 1) => fade(x, k, () => { card(x, a - 19, b - 24, 38, 48, 7); box(x, a - 11, b - 12, 22, 5, 2.5, c); box(x, a - 11, b - 2, 22, 5, 2.5, C.line); box(x, a - 11, b + 8, 14, 5, 2.5, C.line); }), q = ["ok", "ok", "dup", "ok", "bad", "ok"];
  line(x, [[30, 150], [290, 150]], C.line, 3); card(x, 290, 100, 110, 100, 22); say(x, "Once", 345, 151, C.teal, 18, "center", 600); card(x, 444, 60, 150, 200, 16); box(x, 286, 292, 118, 62, 14, undefined, C.line, 2); say(x, "Set aside", 345, 372, C.mute, 15, "center");
  let rows = 0; q.forEach((k, i) => { const s = 0.2 + i * 1.05, a = ramp(t, s, s + 1.5), X = mix(-24, 300, a), end = 1 - ramp(t, s + 1.3, s + 1.55); const col = k === "bad" ? C.accent : k === "dup" ? C.teal : [C.teal, C.gold, C.teal, C.gold, C.accent, C.teal][i];
    if (k === "dup") { const b = ramp(t, s + 1.1, s + 1.9); file(mix(-24, 250, ramp(t, s, s + 1.3)) - b * 30, 150 - b * 86, col, cl(t - s) * (1 - ramp(t, s + 1.7, s + 2.2))); fade(x, pulse(t, s + 1.3, s + 1.6, s + 2.2, s + 2.6), () => say(x, "Seen before", 220, 34, C.mute, 16, "center")); }
    else file(X, 150, col, cl((t - s) * 3) * end); if (k === "bad") { const b = ramp(t, s + 1.5, s + 2.4); file(345, mix(200, 322, b), col, b * (1 - ramp(t, 8.3, 8.9))); }
    if (k === "ok") { const g = ramp(t, s + 1.6, s + 2.4); for (let j = 0; j < 2; j++) box(x, 464, 82 + rows * 40 + j * 20, 110 * ease(cl(g * 1.3 - j * 0.2)) * (1 - ramp(t, 8.3, 8.9)), 9, 4.5, col); rows++; } });
} };

/** InsightIQ: a question becomes a chart, a bad query stops at the door. */
export const insightiq: Scene = { loop: 10, still: 4.6, alt: "A question turns into a query and a chart. A dangerous query is stopped.", draw: (x, t) => {
  const q = "Revenue by region", n = Math.floor(cl((t - 0.3) / 1.4) * q.length), out = ramp(t, 0, 0.5) * (1 - ramp(t, 5.4, 5.9));
  fade(x, out, () => { card(x, 60, 46, 300, 56, 28); say(x, q.slice(0, n), 88, 75, C.ink, 18); if (t < 2 && (t * 2) % 1 < 0.6) { x.font = `500 18px "Avenir Next", "Figtree Variable", sans-serif`; box(x, 91 + x.measureText(q.slice(0, n)).width, 63, 2.5, 23, 1, C.accent); }
    [[90, 60, C.accent], [150, 90, C.ink], [118, 50, C.teal]].forEach(([w, w2, c], i) => { const k = ramp(t, 1.9 + i * 0.25, 2.5 + i * 0.25); box(x, 72, 146 + i * 30, (w2 as number) * k, 9, 4.5, c as string); box(x, 82 + (w2 as number), 146 + i * 30, (w as number) * k, 9, 4.5, C.line); });
    curve(x, 300, 180, 396, 200, ramp(t, 2.8, 3.3), C.line, 2.5); const c = ramp(t, 3, 3.6); fade(x, c, () => card(x, 396, 84, 196, 236, 18)); [150, 112, 84, 52].forEach((h, i) => { const k = ramp(t, 3.4 + i * 0.16, 4.3 + i * 0.16); box(x, 420 + i * 39, 292 - h * k, 26, h * k, 6, [C.teal, C.gold, C.accent, C.line][i]); }); });
  const b = ramp(t, 5.9, 7.1), hit = ramp(t, 7.05, 7.4), gone = 1 - ramp(t, 8.8, 9.5); fade(x, cl((t - 5.8) * 3) * gone, () => { const shake = Math.sin((t - 7.1) * 38) * 7 * cl(1 - (t - 7.1) * 2.2) * (t > 7.1 ? 1 : 0); card(x, mix(-240, 96, b) + shake, 170, 236, 58, 14); say(x, "DROP TABLE orders", mix(-240, 96, b) + 22 + shake, 200, C.accent, 18, "left", 600); box(x, 356, 104, 12, 190, 6, C.teal); cross(x, 332, 170, hit); fade(x, hit, () => say(x, "Stopped", 396, 200, C.teal, 22, "left", 600)); });
} };

/** Ride Pricing: drivers move to where people wait. 40 zones, as in the project. */
export const ride: Scene = { loop: 9, still: 5.4, alt: "A map of forty zones. Pay goes up where demand is high and drivers move there.", draw: (x, t) => {
  const go = pulse(t, 1.4, 4, 7.2, 8.8), dem = Array.from({ length: 40 }, (_, i) => { const c = i % 8, r = Math.floor(i / 8); return cl(1.15 * Math.exp(-((c - 5.4) ** 2 + (r - 1.4) ** 2) / 3.2) + 0.8 * Math.exp(-((c - 1.6) ** 2 + (r - 3.2) ** 2) / 1.8) + 0.06); }), P = (i: number) => [64 + (i % 8) * 65 + 28, 38 + Math.floor(i / 8) * 65 + 28];
  dem.forEach((d, i) => { const [a, b] = P(i); box(x, a - 29, b - 29, 58, 58, 14, C.paper); fade(x, d * (0.35 + 0.55 * go), () => box(x, a - 29, b - 29, 58, 58, 14, C.accent)); });
  const cum: number[] = []; dem.reduce((s, d, i) => (cum[i] = s + d), 0); const tot = cum[39];
  for (let k = 0; k < 40; k++) { const z = cum.findIndex((v) => v >= ((k + 0.5) / 40) * tot), [a, b] = P(k), [c, d] = P(z), u = ease(cl(go * 1.35 - rnd(k) * 0.35)), j = (n: number) => (rnd(k + n) - 0.5) * 30, wob = Math.sin((t / 4.5) * TAU + k) * 1.5; dot(x, mix(a, c + j(20), u), mix(b, d + j(60), u) - Math.sin(u * Math.PI) * 14 + wob, 6, C.teal); }
} };

/** Credit Risk: every score comes with its reasons. */
export const credit: Scene = { loop: 12, still: 3, alt: "Loan after loan is scored. Bars show which facts pushed each score up or down.", draw: (x, t) => {
  const names = ["Credit score", "Debt to income", "Late payments", "Loan size", "Card use"], L = [[-0.9, 0.35, -0.2, 0.3, -0.35], [0.8, 0.6, 0.75, -0.25, 0.4], [-0.35, 0.5, 0.2, 0.55, -0.6]], n = Math.floor(t / 4), k = ramp(t % 4, 0, 1.2), A = L[(n + 2) % 3], B = L[n % 3]; let sum = 0;
  line(x, [[330, 70], [330, 340]], C.line, 2); names.forEach((m, i) => { const v = mix(A[i], B[i], ease(cl(k * 1.5 - i * 0.1))), Y = 92 + i * 56; sum += v; say(x, m, 58, Y + 1, C.ink, 17); box(x, v < 0 ? 330 + v * 92 : 330, Y - 12, Math.abs(v) * 92, 24, 8, v < 0 ? C.teal : C.accent); });
  const s = cl(0.5 + sum * 0.2, 0.06, 0.94), a0 = Math.PI * 0.8, a1 = Math.PI * 2.2; x.lineCap = "round"; x.lineWidth = 15; x.strokeStyle = C.paper; x.beginPath(); x.arc(524, 210, 58, a0, a1); x.stroke(); x.strokeStyle = s > 0.5 ? C.accent : C.teal; x.beginPath(); x.arc(524, 210, 58, a0, mix(a0, a1, s)); x.stroke(); say(x, "Risk", 524, 211, C.ink, 18, "center", 600);
} };

/** GamePulse: measured retention, 100 dots for each version. Day 1, 7 and 30. */
export const gamepulse: Scene = { loop: 11, still: 3.4, alt: "Two groups of a hundred players. After one, seven and thirty days fewer remain, and the new version keeps slightly more after a day.", draw: (x, t) => {
  const K = [[100, 41, 18, 8], [100, 43, 19, 8]], cut = [1.6, 4.4, 7.2], back = ramp(t, 10, 10.9), day = t < 1.9 || t > 10.4 ? "Day 0" : t < 4.7 ? "Day 1" : t < 7.5 ? "Day 7" : "Day 30";
  [0, 1].forEach((g) => { const X = g ? 354 : 72, c = g ? C.accent : C.teal; say(x, g ? "New version" : "Old version", X, 62, C.ink, 18, "left", 600); for (let i = 0; i < 100; i++) { const rank = (i * 37 + 13) % 100; let on = 1; cut.forEach((s, j) => { if (rank >= K[g][j + 1]) on = Math.min(on, 1 - ramp(t, s + rnd(i) * 0.7, s + 0.6 + rnd(i) * 0.7)); }); on = Math.max(on, back); const a = X + (i % 10) * 22 + 8, b = 100 + Math.floor(i / 10) * 22; dot(x, a, b, 3, C.line); dot(x, a, b, 8 * on, c); } });
  say(x, day, 320, 352, C.ink, 22, "center", 600);
} };

/** Product Analytics: the real funnel. Bar widths are the measured counts. */
export const product: Scene = { loop: 9, still: 6, alt: "People move through five steps and fewer reach each one. Bad records are taken out first.", draw: (x, t) => {
  const n = [400, 248.2, 182.4, 105.9, 23.4], names = ["Open", "Sign up", "Done", "First use", "Buy"], out = 1 - ramp(t, 8.2, 8.9); n.forEach((v, i) => { const k = ramp(t, 0.4 + i * 0.7, 1.5 + i * 0.7) * out, w = (v / 400) * 380 * k, Y = 72 + i * 62; say(x, names[i], 60, Y + 1, C.ink, 17); box(x, 170, Y - 18, 380, 36, 12, C.soft); box(x, 170, Y - 18, w, 36, 12, i === 4 ? C.accent : i % 2 ? C.gold : C.teal); if (i < 4) for (let j = 0; j < 9; j++) { const p = (t * 0.55 + j / 9 + i * 0.13) % 1, keep = rnd(j + i * 10) < n[i + 1] / v, X = 182 + rnd(j + i * 31) * ((keep ? n[i + 1] : v) / 400) * 356; fade(x, k * Math.sin(p * Math.PI) * (keep ? 1 : 0.55), () => dot(x, X + (keep ? 0 : p * 34), Y + 18 + p * 26, 3.6, keep ? C.teal : C.mute)); } });
} };

const SEVEN = ["00111100", "01111110", "00000110", "00001100", "00111110", "00011000", "00110000", "00110000"];
/** Vision Transformer: 8 by 8 digit, 16 patches, attention, answer. */
export const vit: Scene = { loop: 10, still: 5.2, alt: "A small image of a seven is cut into sixteen patches. Lines of attention connect them, and the answer lights up.", draw: (x, t) => {
  const cut = ramp(t, 1, 2, ), row = ramp(t, 2.3, 4) * (1 - ramp(t, 8.8, 9.8)), sp = cut * (1 - ramp(t, 9, 9.9)), at = pulse(t, 4.1, 4.7, 7.6, 8.2), ans = pulse(t, 6.2, 6.9, 8.4, 9), pos = (p: number) => { const c = p % 4, r = p >> 2, k = ease(cl(row * 1.3 - p * 0.018)); return [mix(320 + (c - 1.5) * (52 + sp * 14), 62 + p * 34.4, k), mix(200 + (r - 1.5) * (52 + sp * 14), 262, k), mix(1, 0.56, k)]; };
  const q = Math.floor(cl((t - 4.3) / 3.2, 0, 0.99) * 4) * 4 + 1; if (at > 0) for (let p = 0; p < 16; p++) { if (p === q) continue; const w = rnd(p + q * 17) ** 2, [a] = pos(q), [b] = pos(p); x.strokeStyle = C.accent; x.lineWidth = 0.8 + w * 5; fade(x, at * (0.12 + w * 0.8), () => { x.beginPath(); x.moveTo(a, 240); x.quadraticCurveTo((a + b) / 2, 240 - Math.abs(a - b) * 0.52 - 16, b, 240); x.stroke(); }); }
  for (let p = 0; p < 16; p++) { const [a, b, s] = pos(p), z = 26 * s; x.save(); x.translate(a, b); box(x, -z - 1, -z - 1, z * 2 + 2, z * 2 + 2, 6 * s + 2, C.paper); for (let i = 0; i < 4; i++) { const r = (p >> 2) * 2 + (i >> 1), c = (p % 4) * 2 + (i % 2); if (SEVEN[r][c] === "1") box(x, (i % 2 ? 0 : -z), (i >> 1 ? 0 : -z), z, z, 3, C.teal); } if (at > 0 && p === q) box(x, -z - 3, -z - 3, z * 2 + 6, z * 2 + 6, 7, undefined, C.accent, 2.5); x.restore(); }
  for (let d = 0; d < 10; d++) { const X = 120 + d * 44.4; fade(x, row, () => { const on = d === 7 ? ans : 0; dot(x, X, 338, 15 + on * 5, C.paper); if (on) fade(x, on, () => dot(x, X, 338, 20, C.accent)); say(x, String(d), X, 339, on > 0.5 ? C.paper : C.mute, 17, "center", 600); }); }
} };

/** TicketGym: two agents, the same tickets. One says yes to everybody, one looks first. */
export const ticketgym: Scene = { loop: 12, still: 8.6, alt: "Two agents handle the same tickets. The one that says yes to everybody gets every record wrong. The one that looks first gets nearly all of them right.", draw: (x, t) => {
  const out = 1 - ramp(t, 11.2, 11.9), N = 10, miss = 6; line(x, [[320, 40], [320, 360]], C.line, 2);
  [0, 1].forEach((g) => { const X = g ? 350 : 40, c = g ? C.teal : C.gold; say(x, g ? "Looks first" : "Says yes to all", X, 50, C.ink, 18, "left", 600);
    const i = Math.min(N - 1, Math.floor(t)), f = t - i, live = t < N ? 1 : 0;
    fade(x, live * cl(f * 6) * cl((1 - f) * 8), () => { card(x, X, 84, 250, 84, 14); box(x, X + 18, 104, 120, 8, 4, C.ink); box(x, X + 18, 122, 90, 8, 4, C.line); box(x, X + 18, 140, 104, 8, 4, C.line);
      if (g) { for (let k = 0; k < 3; k++) { const u = ramp(f, 0.12 + k * 0.17, 0.27 + k * 0.17); box(x, X + 160, 102 + k * 19, 66 * u, 10, 5, [C.teal, C.gold, C.accent][k]); } }
      else { const u = ramp(f, 0.1, 0.28); fade(x, u, () => { box(x, X + 158, 108, 72, 36, 18, C.gold); say(x, "Yes", X + 194, 127, C.paper, 17, "center", 600); }); } });
    say(x, "Records checked", X, 200, C.mute, 15);
    for (let k = 0; k < N; k++) { const a = X + 13 + (k % 5) * 54, b = 236 + Math.floor(k / 5) * 44, u = ramp(t, k + 0.72, k + 0.98) * out; dot(x, a, b, 4, C.line); if (g && k !== miss) tick(x, a, b, u); else cross(x, a, b, u); }
    const done = Math.floor(cl((t - 0.85) / 1, 0, N)), ok = g ? done - (done > miss ? 1 : 0) : 0; box(x, X, 322, 250, 12, 6, C.soft); box(x, X, 322, 250 * (ok / N) * out, 12, 6, c); say(x, "Handled right", X, 352, C.mute, 15); say(x, `${ok} of ${done}`, X + 250, 352, C.ink, 16, "right", 600); });
} };

/** SimTriage: twenty-four changes, one of them broke the tests. Each test run halves what is left. */
export const simtriage: Scene = { loop: 12, still: 8.4, alt: "Twenty-four small boxes are the changes of one day. Each test run cuts the suspects in half until one box is left. Its waveform shows the error.", draw: (x, t) => {
  const out = 1 - ramp(t, 11.2, 11.9), N = 24, bad = 16, steps: [number, number][] = [[0, 24], [12, 24], [12, 18], [15, 18], [16, 18], [16, 17]];
  const s = Math.min(5, Math.max(0, Math.floor((t - 1.2) / 1.1) + 1)), [lo, hi] = t < 1.2 ? steps[0] : steps[s], X = (i: number) => 46 + (i % 12) * 50, Y = (i: number) => 96 + Math.floor(i / 12) * 58;
  say(x, "Changes of one day", 34, 48, C.ink, 18, "left", 600);
  for (let i = 0; i < N; i++) { const inside = i >= lo && i < hi, found = i === bad && t > 6.7; fade(x, (inside ? 1 : 0.22) * out, () => box(x, X(i) - 17, Y(i) - 17, 34, 34, 8, found ? C.accent : inside ? C.teal : C.line)); if (found) { fade(x, out, () => cross(x, X(i), Y(i), 1)); } }
  const left = hi - lo; fade(x, out, () => say(x, left === 1 ? "This one broke it" : `${left} suspects left`, 606, 48, left === 1 ? C.accent : C.mute, 17, "right", 600));
  const g = ramp(t, 7, 8) * out; fade(x, g, () => { card(x, 34, 212, 572, 158, 14); say(x, "At the first error", 54, 238, C.mute, 15);
    const pts = (y: number, bits: number[]) => { const p: [number, number][] = []; bits.forEach((b, i) => { const a = 54 + i * 38; p.push([a, y - b * 20], [a + 38, y - b * 20]); }); return p; };
    line(x, pts(284, [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1]), C.teal, 2.5); line(x, pts(320, [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1]), C.gold, 2.5); line(x, pts(354, [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1]), C.ink, 2.5);
    const e = ramp(t, 8, 8.4); fade(x, e, () => { line(x, [[396, 226], [396, 362]], C.accent, 2.5); dot(x, 396, 320, 6, C.accent); }); });
} };

/** FarmTrace: the queue is the longest bar, but one host is the reason. */
export const farmtrace: Scene = { loop: 12, still: 8.2, alt: "Jobs wait in a long queue. Behind it, four hosts work through their stages. One stage on one host turns red: that is the real reason.", draw: (x, t) => {
  const out = 1 - ramp(t, 11.2, 11.9), q = ramp(t, 0.6, 3.2), find = ramp(t, 5.6, 6.6);
  say(x, "One slow job", 34, 44, C.ink, 18, "left", 600);
  box(x, 34, 62, 572, 26, 8, C.soft); fade(x, out, () => { box(x, 34, 62, 470 * q, 26, 8, C.gold); if (q > 0.5) say(x, "Waiting in the queue", 50, 76, C.paper, 15, "left", 600); ([[508, 44, C.teal], [554, 14, C.teal], [570, 34, C.teal]] as [number, number, string][]).forEach(([a, w, c], k) => box(x, a, 62, w * ramp(t, 3.1 + k * 0.25, 3.35 + k * 0.25), 26, 5, c)); });
  const cols = ["Fetch", "Compile", "Simulate", "Upload"]; cols.forEach((c, i) => say(x, c, 172 + i * 118, 126, C.mute, 15, "center"));
  for (let h = 0; h < 4; h++) { const y = 146 + h * 52; say(x, `Host ${h + 1}`, 34, y + 21, C.ink, 16);
    for (let c = 0; c < 4; c++) { const a = 118 + c * 118, on = ramp(t, 3.8 + (h * 4 + c) * 0.1, 4.1 + (h * 4 + c) * 0.1) * out, hot = h === 2 && c === 0; box(x, a, y, 108, 42, 9, C.soft);
      fade(x, on, () => { box(x, a, y, 108, 42, 9, C.teal); if (hot) fade(x, find, () => box(x, a, y, 108, 42, 9, C.accent)); if (hot && find > 0.5) say(x, "4 times slower", a + 54, y + 22, C.paper, 14, "center", 600); });
      if (hot && find > 0) fade(x, find * out, () => box(x, a - 5, y - 5, 118, 52, 12, undefined, C.accent, 3)); } }
  fade(x, ramp(t, 6.8, 7.4) * out, () => say(x, "The queue is only the symptom", 606, 44, C.accent, 17, "right", 600));
} };
