import { C, TAU, box, card, cl, cross, curve, dot, ease, fade, line, mix, pulse, ramp, rnd, say, tick, type Scene } from "./kit";

/** Tuuin AI: four apps, one backend. */
export const tuuin: Scene = { loop: 8, still: 3, alt: "Four apps send requests to one backend and get answers back.", draw: (x, t) => {
  const apps: [string, number, number, string][] = [["iPhone", 120, 100, C.accent], ["Web", 520, 100, C.teal], ["Admin", 120, 300, C.gold], ["Chrome", 520, 300, C.accent]];
  apps.forEach(([n, a, b, c], i) => {
    line(x, [[a, b], [320, 200]], C.line, 2);
    for (let j = 0; j < 4; j++) { const p = (t / 4 + j / 4 + i * 0.09) % 1, out = j % 2 === 0, k = ease(out ? p : 1 - p); fade(x, Math.sin(p * Math.PI) * 1.4, () => dot(x, mix(a, 320, k), mix(b, 200, k), 5, out ? c : C.ink)); }
    const lift = Math.sin((t / 8) * TAU + i * 1.6) * 5; card(x, a - 58, b - 34 + lift, 116, 68, 20); dot(x, a - 34, b + lift, 6, c); say(x, n, a - 18, b + 1 + lift);
  });
  const r = 58 + Math.sin((t / 4) * TAU) * 2; fade(x, 0.14, () => dot(x, 320, 200, r + 20, C.teal)); dot(x, 320, 200, r, C.teal); say(x, "538", 320, 192, C.paper, 28, "center", 600); say(x, "routes", 320, 217, "#cfe0dd", 15, "center");
} };

/** EmpiriLaw: speech becomes text, and the text finds its source. */
export const citation: Scene = { loop: 9, still: 6.2, alt: "A recording is read, one sentence lights up, and a line connects it to the case that supports it.", draw: (x, t) => {
  const k = ramp(t, 0.2, 4), out = ramp(t, 0, 0.6) * (1 - ramp(t, 8.2, 8.9)), n = 64;
  x.translate(0, 18);
  fade(x, out, () => {
    for (let i = 0; i < n; i++) { const p = i / n, h = 10 + Math.abs(Math.sin(i * 0.55) * Math.sin(i * 0.17 + 1)) * 62, on = p < k; box(x, 60 + i * 8.2, 96 - h / 2, 4, h, 2, on ? (p > 0.42 && p < 0.72 ? C.accent : C.ink) : C.line); }
    dot(x, 60 + k * n * 8.2, 96, 7 * (1 - ramp(t, 4, 4.4)), C.accent);
    const rows = [[60, 190, 210], [60, 222, 262], [60, 254, 236], [60, 286, 176]];
    rows.forEach(([a, b, w], i) => { const g = ramp(t, 0.6 + i * 0.8, 1.6 + i * 0.8); if (i === 1 || i === 2) { const hl = ramp(t, 4.1 + (i - 1) * 0.25, 4.8 + (i - 1) * 0.25); box(x, a - 8, b - 10, (w + 16) * hl, 22, 7, "rgba(196,88,45,.2)"); } box(x, a, b - 4, w * g, 8, 4, i === 1 || i === 2 ? C.ink : C.mute); });
    curve(x, 340, 238, 404, 238, ramp(t, 5, 5.6), C.accent, 2.5);
    const c = ramp(t, 5.3, 6.2); fade(x, c, () => { card(x, 404 + (1 - c) * 24, 168, 180, 140); const l = 426 + (1 - c) * 24; say(x, "Source", l, 196, C.accent, 15, "left", 600); [120, 136, 96].forEach((w, i) => box(x, l, 220 + i * 18, w, 7, 4, i ? C.line : C.ink)); });
    tick(x, 560, 284, ramp(t, 6.2, 6.8));
  });
} };

/** EmpiriLaw: 400 ways to serve a model, one winner. */
export const inference: Scene = { loop: 9, still: 6.5, alt: "Four hundred settings are tested, sorted by cost and speed, and the best one is picked.", draw: (x, t) => {
  const go = ramp(t, 2.6, 4.6) * (1 - ramp(t, 7.9, 8.9)), pick = ramp(t, 5, 5.8) * (1 - ramp(t, 7.5, 7.9));
  fade(x, go, () => { line(x, [[90, 60], [90, 340], [560, 340]], C.line, 2); say(x, "Cost", 560, 364, C.mute, 15, "right"); say(x, "Speed", 90, 38, C.mute, 15, "center"); });
  for (let i = 0; i < 400; i++) {
    const gx = 168 + (i % 25) * 12.7, gy = 108 + Math.floor(i / 25) * 12.7, a = rnd(i), b = rnd(i + 900), best = i === 137, cost = best ? 0.16 : 0.2 + a * 0.75, sp = best ? 0.93 : cl(0.12 + cost * 0.5 + (b - 0.5) * 0.5, 0.03, 0.84), px = 90 + cost * 460, py = 340 - sp * 270;
    const lag = ease(cl(go * 1.4 - rnd(i + 50) * 0.4)), lit = cl((t - 0.2 - rnd(i + 7) * 2) * 3) * (1 - ramp(t, 7.9, 8.9)), X = mix(gx, px, lag), Y = mix(gy, py, lag);
    if (best) { fade(x, pick * 0.25, () => dot(x, X, Y, 24, C.accent)); dot(x, X, Y, 4 + pick * 5, pick > 0.05 ? C.accent : C.teal); } else fade(x, (0.25 + 0.75 * Math.max(lit, go)) * (1 - pick * 0.68), () => dot(x, X, Y, 3.6, i % 3 ? C.teal : C.gold));
  }
  fade(x, pick, () => say(x, "2x speed, 49% lower projected cost", 190, 91, C.ink, 17));
} };

/** Plant Culture Systems: the list reorders until the right plant is near the top. */
export const plants: Scene = { loop: 9, still: 7, alt: "Plants on a list change places until the right one is in the top three.", draw: (x, t) => {
  const order = [[4, 4, 2, 0], [0, 1, 1, 2], [1, 0, 0, 1], [2, 2, 3, 3], [3, 3, 4, 4]], cut = [2.2, 4, 5.8], names = ["Climate", "Soil", "Budget"];
  names.forEach((n, i) => { const on = ramp(t, cut[i] - 0.7, cut[i] - 0.2) * (1 - ramp(t, 8.2, 8.8)), Y = 118 + i * 82; box(x, 56, Y - 26, 148, 52, 26, C.paper, C.line); fade(x, on, () => box(x, 56, Y - 26, 148, 52, 26, C.teal)); say(x, n, 130, Y + 1, on > 0.5 ? C.paper : C.ink, 17, "center"); });
  order.forEach((o, i) => {
    let p = o[0]; cut.forEach((c, j) => { p = mix(p, o[j + 1], ramp(t, c, c + 1)); }); p = mix(p, o[0], ramp(t, 8.2, 9)); const Y = 74 + p * 63, me = i === 0, top = me ? ramp(t, 6.8, 7.4) * (1 - ramp(t, 8.1, 8.5)) : 0;
    card(x, 262, Y - 25, 320, 50, 25); if (top) fade(x, top, () => box(x, 262, Y - 25, 320, 50, 25, undefined, C.accent, 2.5));
    x.save(); x.translate(292, Y + 8); const c = me ? C.accent : [C.teal, C.gold, C.teal, C.gold][i - 1]; for (const s of [-1, 1]) { x.save(); x.rotate(s * (0.7 + Math.sin((t / 4.5) * TAU + i) * 0.06)); x.fillStyle = c; x.beginPath(); x.ellipse(0, -10, 5, 11, 0, 0, TAU); x.fill(); x.restore(); } x.restore();
    box(x, 324, Y - 4, [150, 118, 176, 98, 134][i], 8, 4, me ? C.ink : C.line); say(x, String(Math.round(p) + 1), 560, Y + 1, C.mute, 16, "center");
  });
} };

/** ClauseCheck: read, find, and let a person say no. */
export const clausecheck: Scene = { loop: 10, still: 6.4, alt: "A contract is read. Three clauses are found. A person rejects one, and it becomes a new test.", draw: (x, t) => {
  const out = ramp(t, 0, 0.6) * (1 - ramp(t, 9.2, 9.8)), s = ramp(t, 0.3, 4.4), y0 = 62, y1 = 338;
  fade(x, out, () => {
    card(x, 64, 44, 226, 312, 14); const hot = [2, 6, 10]; for (let i = 0; i < 13; i++) { const Y = 74 + i * 21, w = [150, 178, 170, 120, 182, 160, 176, 98, 172, 184, 166, 142, 110][i], h = hot.indexOf(i); if (h >= 0) box(x, 82, Y - 9, (w + 16) * ramp(mix(y0, y1, s), Y, Y + 26), 18, 6, ["rgba(18,95,92,.2)", "rgba(196,88,45,.2)", "rgba(184,148,76,.28)"][h]); box(x, 90, Y - 3, w, 6, 3, h >= 0 ? C.ink : C.line); }
    fade(x, 1 - ramp(t, 4.3, 4.7), () => { const Y = mix(y0, y1, s); box(x, 64, Y - 1.5, 226, 3, 1.5, C.accent); });
    hot.forEach((r, i) => { const Y0 = 74 + r * 21, at = 0.3 + ((Y0 - y0) / (y1 - y0)) * 4.1 + 0.4, k = ramp(t, at, at + 0.8), Y = 98 + i * 96, no = i === 1, go = no ? ramp(t, 6.8, 7.8) : 0; curve(x, 278, Y0, 356, Y, ramp(t, at - 0.2, at + 0.4) * (1 - go), C.line, 2);
      fade(x, k * (no ? 1 - ramp(t, 7.5, 8) : 1), () => { const X = mix(376, 356, k) + go * 90, YY = Y + go * 130; card(x, X, YY - 32, 220, 64); box(x, X + 20, YY - 13, 110, 7, 4, C.ink); box(x, X + 20, YY + 5, 78, 7, 4, C.line); if (no) cross(x, X + 192, YY, ramp(t, 5.8, 6.3)); else tick(x, X + 192, YY, ramp(t, 5 + i * 0.2, 5.5 + i * 0.2)); });
    });
    fade(x, ramp(t, 7.4, 8), () => say(x, "Rejected, so it is a new test", 356, 196, C.accent, 16));
  });
} };

/** LLMGate: one provider goes away, nobody notices. */
export const llmgate: Scene = { loop: 10, still: 6, alt: "Requests flow to one provider. It goes down and they move to the other without stopping.", draw: (x, t) => {
  const L = 10, D = 2.5, N = 40, down = pulse(t, 3, 3.4, 7.2, 7.8), isDown = (s: number) => { const v = ((s % L) + L) % L; return v > 3.1 && v < 7.4; };
  line(x, [[40, 200], [290, 200]], C.line, 2); curve(x, 310, 200, 516, 104, 1, C.line, 2); curve(x, 310, 200, 516, 296, 1, C.line, 2);
  for (let i = 0; i < N; i++) { const p = (((t / D) * 1 + i / N) % 1 + 1) % 1, at = t - (p - 0.52) * D, b = isDown(at), Yo = (rnd(i) - 0.5) * 90; let X, Y; if (p < 0.52) { const k = p / 0.52; X = mix(40, 300, k); Y = 200 + Yo * (1 - ease(k)); } else { const k = (p - 0.52) / 0.48; X = mix(310, 510, k); Y = mix(200, b ? 296 : 104, ease(k)); } fade(x, cl(Math.min(p, 1 - p) * 12), () => dot(x, X, Y, 4.6, b && p > 0.52 ? C.accent : C.teal)); }
  fade(x, 0.12, () => dot(x, 300, 200, 56 + Math.sin(t * TAU / 2.5) * 3, C.ink)); dot(x, 300, 200, 40, C.ink); say(x, "Gate", 300, 201, C.paper, 16, "center", 600);
  ([[104, "A", down], [296, "B", 0]] as [number, string, number][]).forEach(([Y, n, d]) => { card(x, 510, Y - 36, 84, 72, 20); fade(x, 1 - d * 0.8, () => say(x, n, 552, Y + 1, C.ink, 24, "center", 600)); if (d) cross(x, 590, Y - 32, d); });
} };
