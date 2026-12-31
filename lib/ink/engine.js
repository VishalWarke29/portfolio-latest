// One long scroll drawn with ink dust. Scrolling moves the grains themselves, and every drawing acts out what it is.
import { FS, VS } from "./shaders";
import { NG, ball, rgb, rng, solid, text } from "./grains";
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const calm = matchMedia("(prefers-reduced-motion:reduce)"),
  small = matchMedia("(max-width:860px)");
let paused = false;
const still = () => paused || calm.matches;
const cv = $("#gl"),
  gl = cv.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true }),
  secs = $$("section"),
  P = $$("#list button"),
  night = $("#night"),
  NS = secs.length;
let W = 0,
  H = 0,
  D = 0,
  prog,
  U = {},
  bufA,
  bufB,
  T = 0,
  yaw = 0,
  yg = 0,
  vy = 0,
  burst = 0,
  bg = 0,
  wind = 0,
  lastY = scrollY,
  mx = 9,
  my = 9,
  pmx = 9,
  pmy = 9,
  mvx = 0,
  mvy = 0,
  drag = null,
  geo = [],
  tops = [],
  tall = [],
  fade = [],
  ends = 1,
  shown = [],
  cur = 0,
  pair = [-1, -1],
  m = 0,
  hop = null,
  intro = null,
  count = NG,
  at = -1;
// Two inks for every drawing, and the paper it is printed on.
const DUO = [
  ["#2030ff", "#ff3d8b", "#f0f2ff"],
  ["#f5361c", "#8a22e0", "#ffefec"],
  ["#e0117a", "#ff8a00", "#fff0f8"],
  ["#ff7400", "#2030ff", "#eef3ff"],
  ["#00914f", "#b0c400", "#ebfaf0"],
  ["#0a62e8", "#00b8a0", "#e8f6ff"],
  ["#ff9d00", "#f0281e", "#fff8d8"],
  ["#00a596", "#4a2cff", "#e8faf7"],
  ["#8b3dff", "#ff4aa0", "#f5eeff"],
  ["#d3124f", "#ff8a00", "#ffeef2"],
];
const LIFE = {
  tee: 1,
  bag: 2,
  wave: 3,
  leaf: 4,
  bank: 5,
  bolt: 6,
  doc: 5,
  chip: 7,
  ticket: 2,
  hour: 9,
  car: 10,
  fork: 11,
  eye: 12,
  shield: 7,
  pin: 13,
  ask: 14,
  loop: 11,
  card: 5,
  pad: 15,
  lens: 16,
  cap: 17,
  tower: 18,
  mail: 13,
  hand: 19,
  branch: 7,
};
const B = secs.map((e) => ({
  shape: e.dataset.shape,
  text: e.dataset.shape[0] === "=",
  life: LIFE[e.dataset.shape] || 0,
  col: rgb(DUO[e.dataset.hue][0]),
  two: rgb(DUO[e.dataset.hue][1]),
  paper: rgb(DUO[e.dataset.hue][2]),
  side: +e.dataset.side,
  dark: e.dataset.dark ? 1 : 0,
}));
function setup() {
  const c = (t, s) => {
    const x = gl.createShader(t);
    gl.shaderSource(x, s);
    gl.compileShader(x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x));
    return x;
  };
  prog = gl.createProgram();
  gl.attachShader(prog, c(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, c(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  for (const n of [
    "M",
    "T",
    "sz",
    "burst",
    "wind",
    "asp",
    "splash",
    "drop",
    "pA",
    "pB",
    "rot",
    "mouse",
    "life",
    "solidM",
    "wipe",
    "colA",
    "colB",
    "twoA",
    "twoB",
  ])
    U[n] = gl.getUniformLocation(prog, n);
  const R = new Float32Array(NG * 4),
    r = rng(3);
  for (let i = 0; i < R.length; i++) R[i] = r();
  const mk = (l, d) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0);
    return b;
  };
  bufA = mk(0, new Float32Array(NG * 4));
  bufB = mk(1, new Float32Array(NG * 4));
  mk(2, R);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
}
const get = (n) => (n[0] === "=" ? text(n.slice(1), W < H) : solid(n)),
  put = (b, d) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, d);
  };
function load(i, j) {
  if (pair[0] === i && pair[1] === j) return;
  put(bufA, i === -2 ? ball() : get(B[i].shape));
  put(bufB, get(B[j].shape));
  pair = [i, j];
}
// Read the layout once, so scrolling never has to. The height is the tallest the window gets, so a phone's address bar can slide away without a jump.
function measure() {
  const w = innerWidth,
    h = cv.clientHeight || innerHeight,
    d = Math.min(devicePixelRatio || 1, 2),
    same = w === W && h === H && d === D;
  W = w;
  H = h;
  D = d;
  if (!same && gl) {
    cv.width = W * D;
    cv.height = H * D;
    gl.viewport(0, 0, cv.width, cv.height);
  }
  tops = secs.map((e) => e.offsetTop);
  tall = secs.map((e) => e.offsetHeight);
  ends = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  // Text is gone before it can slide under the menu.
  fade = secs.map((e) => {
    const f = e.firstElementChild;
    const top = f.querySelector(".copy").getBoundingClientRect().top - f.getBoundingClientRect().top;
    return Math.min(H * 0.24, Math.max(50, top - 44));
  });
  geo = secs.map((e, i) => {
    const b = B[i],
      f = e.firstElementChild,
      c = f.querySelector(".copy").getBoundingClientRect(),
      o = f.getBoundingClientRect(),
      pad = parseFloat(getComputedStyle(f).paddingLeft),
      a = W / H,
      top = c.top - o.top,
      bar = 56;
    // Above the text on phones and for the big words; beside it, on the same middle line, everywhere else.
    if (small.matches || (b.text && !b.side)) {
      const room = (top - bar) / H,
        y = 1 - (bar + top) / H;
      return { x: 0, y, s: b.text ? Math.min((W - pad * 2) / H, room * (W < H ? 1.5 : 3.4)) : Math.min(a * 0.72, room * 0.92) };
    }
    const l = b.side > 0 ? c.right - o.left : pad,
      r = b.side > 0 ? W - pad : c.left - o.left,
      half = (r - l) / H,
      mid = top + c.height / 2;
    return { x: (l + r - W) / H, y: 1 - (2 * mid) / H, s: b.text ? half * 0.9 : Math.min(0.78, half * 0.86, ((mid - bar) / H) * 1.85) };
  });
  return same;
}
// Where the page is, as one number: 2.0 is the third drawing at rest, 2.5 is halfway to the next.
function where() {
  let i = 0;
  for (let k = 1; k < NS; k++) if (tops[k] - scrollY <= H * 0.92) i = k;
  if (!i) return 0;
  return i - 1 + cl((H * 0.92 - (tops[i] - scrollY)) / (H * 0.74));
}
const line = $("#line i");
let paint = "",
  wash = "";
function read() {
  const y = scrollY;
  secs.forEach((e, i) => {
    const f = e.firstElementChild,
      t = tops[i] - y,
      b = t + tall[i];
    const o = (i ? 1 - cl((t - H * 0.1) / (H * 0.42)) : 1) * (i === NS - 1 ? 1 : 1 - cl((H - b) / fade[i]));
    const v = calm.matches || !gl ? 1 : Math.round(o * 50) / 50;
    if (shown[i] !== v) {
      shown[i] = v;
      f.style.opacity = v;
      f.style.visibility = v ? "visible" : "hidden";
    }
  });
  const n = Math.round(where());
  if (n !== at) {
    at = n;
    const e = secs[n],
      v = e.dataset.v;
    $$("header a").forEach((a) => (a.hash === "#" + v ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    document.documentElement.style.setProperty("--acc", DUO[e.dataset.hue][0]);
    if (!gl) {
      paper(B[n].paper);
      night.style.visibility = B[n].dark ? "visible" : "hidden";
    }
    const p = e.dataset.p;
    document.body.classList.toggle("inproj", p != null);
    if (p != null) {
      P.forEach((b, j) => b.setAttribute("aria-pressed", j === +p));
      const b = P[p],
        l = $("#list");
      if (l.scrollWidth > l.clientWidth + 4)
        l.scrollTo({ left: b.offsetLeft - l.clientWidth / 2 + b.clientWidth / 2, behavior: calm.matches ? "auto" : "smooth" });
    }
  }
  line.style.transform = `scaleX(${cl(y / ends)})`;
}
const G = (i) => geo[Math.max(0, i)],
  lerpC = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const paper = (c) => {
  const v = `rgb(${c.map((v) => Math.round(v * 255))})`;
  if (v !== paint) document.body.style.backgroundColor = paint = v;
};
let raf = 0,
  then = 0,
  slow = 0;
function frame(now) {
  raf = 0;
  const raw = (now - then) / 1000,
    dt = cl(raw, 0.001, 0.05);
  then = now;
  read();
  const st = still(),
    L = (k) => (st ? 1 : 1 - Math.exp(-dt * k)),
    q = where();
  if (!st) {
    T += dt;
    wind += (cl((Math.abs(scrollY - lastY) / H / dt) * 0.16, 0, 0.9) - wind) * L(5);
  } else wind = 0;
  lastY = scrollY;
  let splash = 0,
    drop = 0,
    i,
    j;
  if (intro && (st || scrollY > H * 0.4)) intro = null;
  if (intro) {
    intro.t += dt;
    const f = 0.62;
    i = -2;
    j = 0;
    drop = intro.t < f ? 1.9 * (1 - (intro.t / f) ** 2) : 0;
    m = cl((intro.t - f) / 2.1);
    splash = 1 - m * 0.6;
    cur = 0;
    if (intro.t > f + 2.1) intro = null;
  } else {
    const gap = Math.abs(q - cur);
    if (hop) {
      hop.t += dt / 1.7;
      m = cl(hop.t);
      i = hop.a;
      j = hop.b;
      splash = 0.35;
      if (m >= 1) {
        cur = hop.b;
        hop = null;
      }
    } else if (st) {
      cur = Math.round(q);
    } else if (gap > 1.6) {
      const a = Math.round(cur),
        b = Math.round(q);
      if (a === b) cur = q;
      else {
        hop = { a, b, t: 0 };
        i = a;
        j = b;
        m = 0;
      }
    } else cur += (q - cur) * L(7);
    if (!hop) {
      const c = cl(cur, 0, NS - 1);
      i = Math.min(NS - 2, Math.floor(c + 1e-4));
      j = i + 1;
      m = c - i;
    }
  }
  load(i, j);
  const ga = i === -2 ? { x: 0, y: geo[0].y, s: 1 } : G(i),
    gb = G(j),
    A = i === -2 ? { col: B[0].col, two: B[0].two, paper: B[0].paper, life: 0, text: 1, dark: 0 } : B[i],
    Z = B[j];
  if (!drag) {
    yg += vy * dt;
    vy *= Math.exp(-dt * 1.8);
  }
  yaw += (yg - yaw) * L(6);
  burst += ((st ? 0 : bg) - burst) * L(bg ? 4 : 3);
  pmx += (mx - pmx) * L(9);
  pmy += (my - pmy) * L(9);
  mvx = st ? 0 : cl(mx - pmx, -0.8, 0.8);
  mvy = st ? 0 : cl(my - pmy, -0.8, 0.8);
  // Night: the page floods with ink, spreading from the drawing.
  const e = (t) => t * t * (3 - 2 * t),
    mm = cl(m),
    far = Math.hypot(W / H, 1) * 1.35;
  let r = 0,
    cx = gb.x,
    cy = gb.y;
  if (A.dark && Z.dark) r = 9;
  else if (Z.dark) {
    r = far * 1.25 * e(cl((mm - 0.12) / 0.7));
  } else if (A.dark) {
    cx = ga.x;
    cy = ga.y;
    r = far * 1.25 * (1 - e(cl((mm - 0.18) / 0.7)));
  }
  const flood =
    r <= 0
      ? ""
      : r > 8
        ? "none"
        : `circle(${((r * H) / 2).toFixed(1)}px at ${(((cx + W / H) * H) / 2).toFixed(1)}px ${(((1 - cy) * H) / 2).toFixed(1)}px)`;
  if (flood !== wash) {
    wash = flood;
    night.style.clipPath = flood;
    night.style.visibility = flood ? "visible" : "hidden";
  }
  const sway = st ? -0.45 : -0.34 + 0.36 * Math.sin(T * 0.5),
    spin = Math.PI * 2 * e(mm),
    tilt = (st ? 0.14 : 0.13 + 0.07 * Math.sin(T * 0.7)) + (small.matches || my > 8 ? 0 : -pmy * 0.12);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform1f(U.M, mm);
  gl.uniform1f(U.T, T);
  gl.uniform1f(U.sz, Math.max(1.5, H * (small.matches ? 0.0031 : 0.0032) * Math.min(1.7, Math.sqrt(NG / count))) * D);
  gl.uniform1f(U.burst, burst);
  gl.uniform1f(U.wind, wind);
  gl.uniform1f(U.asp, W / H);
  gl.uniform1f(U.splash, splash);
  gl.uniform1f(U.drop, drop);
  gl.uniform4f(U.pA, ga.x, ga.y, ga.s, 0);
  gl.uniform4f(U.pB, gb.x, gb.y, gb.s, 0);
  gl.uniform3f(U.rot, yaw + sway + spin * 0.5, yaw + sway - Math.PI + spin * 0.5, tilt);
  gl.uniform4f(U.mouse, pmx, pmy, mvx, mvy);
  gl.uniform2i(U.life, st ? 0 : A.life, st ? 0 : Z.life);
  gl.uniform2i(U.solidM, A.text ? 0 : 1, Z.text ? 0 : 1);
  gl.uniform3f(U.wipe, cx, cy, r);
  gl.uniform3f(U.colA, ...A.col);
  gl.uniform3f(U.colB, ...Z.col);
  gl.uniform3f(U.twoA, ...A.two);
  gl.uniform3f(U.twoB, ...Z.two);
  paper(lerpC(A.paper, Z.paper, mm));
  gl.drawArrays(gl.POINTS, 0, count);
  if (!cv.classList.contains("on")) requestAnimationFrame(() => cv.classList.add("on"));
  if (!st && raw < 0.5 && (slow = raw > 0.03 ? slow + 1 : Math.max(0, slow - 0.25)) > 40 && count > 18000) {
    count = (count * 0.82) | 0;
    slow = 0;
  }
  if (!st && !document.hidden) raf = requestAnimationFrame(frame);
}
const wake = () => {
  if (!raf && gl && prog && !document.hidden) {
    then = performance.now() - 16;
    raf = requestAnimationFrame(frame);
  }
};
$("#pause").onclick = (e) => {
  paused = !paused;
  e.currentTarget.textContent = paused ? "Play" : "Pause";
  e.currentTarget.setAttribute("aria-pressed", paused);
  wake();
};
// Menu and buttons: jump there at once, and let the dust make the trip.
function jump(i) {
  i = cl(i, 0, NS - 1);
  const near = Math.abs(i - where()) < 1.4;
  scrollTo({ top: i ? tops[i] + (i === NS - 1 ? 0 : H * 0.06) : 0, behavior: near && !calm.matches ? "smooth" : "instant" });
  if (!gl) read();
  wake();
}
const FIRST = Object.fromEntries(secs.map((e, i) => [e.id, i]));
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-more]");
  if (b) {
    const d = document.getElementById(b.dataset.more);
    d.showModal();
    d.scrollTop = 0;
  } else if (e.target.closest(".close") || e.target.matches("dialog")) e.target.closest("dialog").close();
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-step]");
  if (b) {
    jump(secs.indexOf(b.closest("section")) + 1);
    return;
  }
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    const i = FIRST[a.hash.slice(1)];
    if (i != null) {
      e.preventDefault();
      history.pushState(null, "", a.hash);
      jump(i);
    }
  }
});
addEventListener("popstate", () => jump(FIRST[location.hash.slice(1)] ?? 0));
P.forEach((b, i) => (b.onclick = () => jump(FIRST.projects + 1 + i)));
addEventListener("keydown", (e) => {
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (d && !$("dialog[open]")) {
    e.preventDefault();
    jump(Math.round(where()) + d);
  }
});
const free = (e) => !e.target.closest("a,button,dialog,#list"),
  u = (x, y) => [(x * 2 - W) / H, (H - y * 2) / H];
addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType === "mouse") {
      const f = mx > 8;
      [mx, my] = u(e.clientX, e.clientY);
      if (f) {
        pmx = mx;
        pmy = my;
      }
    }
    if (drag) {
      const d = e.clientX - drag.x;
      drag.x = e.clientX;
      drag.f += Math.abs(d);
      yg += d * 0.008;
      vy = d * 0.45;
      if (drag.f > 8) bg = 0;
    }
    wake();
  },
  { passive: true },
);
addEventListener("pointerdown", (e) => {
  if (!free(e)) return;
  const [a, b] = u(e.clientX, e.clientY),
    g = G(Math.round(cur));
  if (Math.hypot(a - g.x, b - g.y) < Math.max(0.7, Math.min(1.2, g.s))) {
    drag = { x: e.clientX, f: 0 };
    bg = 1;
    wake();
  }
});
const up = () => {
  drag = null;
  bg = 0;
};
addEventListener("pointerup", up);
addEventListener("pointercancel", up);
document.addEventListener("selectstart", (e) => {
  if (drag) e.preventDefault();
});
addEventListener("scroll", () => (gl ? wake() : read()), { passive: true });
let rz = 0;
addEventListener("resize", () => {
  const w = W;
  if (measure()) return;
  if (W !== w) {
    clearTimeout(rz);
    rz = setTimeout(() => {
      pair = [-1, -1];
      wake();
    }, 120);
  }
  if (gl && prog) {
    cancelAnimationFrame(raf);
    frame(performance.now());
  }
});
document.addEventListener("visibilitychange", wake);
calm.addEventListener("change", wake);
measure();
read();
document.fonts.ready.then(() => {
  measure();
  wake();
});
if (gl)
  Promise.race([document.fonts.load("700 200px 'Unbounded Variable'"), new Promise((r) => setTimeout(r, 1500))]).then(() => {
    setup();
    document.documentElement.classList.add("ink");
    measure();
    const h = FIRST[location.hash.slice(1)];
    if (h) jump(h);
    cur = Math.round(where());
    if (!cur && scrollY < 40 && !still()) intro = { t: 0 };
    wake();
    const all = [...new Set(B.map((b) => b.shape))];
    let i = 0;
    const idle = () => {
      if (i < all.length) {
        get(all[i++]);
        setTimeout(idle, 60);
      }
    };
    setTimeout(idle, 900);
  });
