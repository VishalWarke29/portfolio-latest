// Every drawing starts flat, in a 100 x 100 box.
const rr = (q, x, y, w, h, r) => {
    q.beginPath();
    q.roundRect(x, y, w, h, r);
    q.fill();
  },
  ci = (q, x, y, r) => {
    q.beginPath();
    q.arc(x, y, r, 0, 7);
    q.fill();
  },
  pl = (q, p) => {
    q.beginPath();
    p.forEach(([a, b], i) => (i ? q.lineTo(a, b) : q.moveTo(a, b)));
    q.closePath();
    q.fill();
    q.lineJoin = "round";
    q.lineWidth = 5;
    q.stroke();
  },
  st = (q, w, f) => {
    q.lineWidth = w;
    q.lineCap = q.lineJoin = "round";
    q.beginPath();
    f(q);
    q.stroke();
  },
  cut = (q, f) => {
    q.globalCompositeOperation = "destination-out";
    f();
    q.globalCompositeOperation = "source-over";
  };
const SH = {
  cap: (q) => {
    q.beginPath();
    q.moveTo(23, 50);
    q.lineTo(50, 62);
    q.lineTo(77, 50);
    q.lineTo(77, 70);
    q.quadraticCurveTo(50, 92, 23, 70);
    q.closePath();
    q.fill();
    cut(q, () =>
      st(q, 9, (c) => {
        c.moveTo(8, 43);
        c.lineTo(50, 62);
        c.lineTo(92, 43);
      }),
    );
    pl(q, [
      [50, 17],
      [93, 36],
      [50, 55],
      [7, 36],
    ]);
    st(q, 6, (c) => {
      c.moveTo(90, 38);
      c.lineTo(90, 66);
    });
    ci(q, 90, 70, 6);
  },
  tower: (q) => {
    st(q, 8, (c) => {
      c.moveTo(50, 38);
      c.lineTo(26, 92);
      c.moveTo(50, 38);
      c.lineTo(74, 92);
      c.moveTo(36, 70);
      c.lineTo(64, 70);
    });
    ci(q, 50, 32, 9);
    for (const s of [0, Math.PI]) for (const d of [21, 37]) st(q, 7.5, (c) => c.arc(50, 32, d, s - 0.75, s + 0.75));
  },
  v: (q) =>
    st(q, 21, (c) => {
      c.moveTo(17, 19);
      c.lineTo(50, 82);
      c.lineTo(83, 19);
    }),
  tee: (q) => {
    pl(q, [
      [33, 14],
      [8, 30],
      [17, 50],
      [28, 44],
      [28, 88],
      [72, 88],
      [72, 44],
      [83, 50],
      [92, 30],
      [67, 14],
      [60, 14],
    ]);
    cut(q, () => {
      q.beginPath();
      q.ellipse(50, 10, 13, 13, 0, 0, 7);
      q.fill();
    });
  },
  bag: (q) => {
    pl(q, [
      [20, 36],
      [80, 36],
      [87, 90],
      [13, 90],
    ]);
    st(q, 8, (c) => {
      c.moveTo(35, 44);
      c.lineTo(35, 28);
      c.bezierCurveTo(35, 4, 65, 4, 65, 28);
      c.lineTo(65, 44);
    });
  },
  wave: (q) => {
    [
      [10, 18],
      [27, 44],
      [44, 80],
      [61, 52],
      [78, 26],
    ].forEach(([x, h]) => rr(q, x, 50 - h / 2, 13, h, 6.5));
  },
  leaf: (q) => {
    q.beginPath();
    q.moveTo(50, 70);
    q.bezierCurveTo(4, 74, 0, 34, 8, 20);
    q.bezierCurveTo(34, 18, 52, 34, 50, 70);
    q.fill();
    q.beginPath();
    q.moveTo(51, 58);
    q.bezierCurveTo(52, 24, 74, 10, 94, 10);
    q.bezierCurveTo(98, 38, 84, 60, 51, 58);
    q.fill();
    st(q, 9, (c) => {
      c.moveTo(50, 56);
      c.quadraticCurveTo(52, 78, 50, 92);
    });
  },
  bank: (q) => {
    pl(q, [
      [50, 9],
      [90, 32],
      [10, 32],
    ]);
    [16, 37, 58, 76].forEach((x, i) => rr(q, [15, 34.5, 55, 75][i], 40, 11, 34, 3));
    rr(q, 8, 79, 84, 12, 4);
  },
  bolt: (q) =>
    pl(q, [
      [58, 7],
      [20, 56],
      [46, 56],
      [38, 93],
      [80, 40],
      [53, 40],
    ]),
  doc: (q) => {
    rr(q, 18, 8, 64, 84, 10);
    cut(q, () => {
      st(q, 6.5, (c) => {
        c.moveTo(33, 28);
        c.lineTo(67, 28);
        c.moveTo(33, 43);
        c.lineTo(55, 43);
      });
      st(q, 8, (c) => {
        c.moveTo(35, 66);
        c.lineTo(46, 76);
        c.lineTo(66, 56);
      });
    });
  },
  chip: (q) => {
    for (const k of [30, 50, 70]) {
      rr(q, k - 4, 4, 8, 92, 4);
      rr(q, 4, k - 4, 92, 8, 4);
    }
    rr(q, 18, 18, 64, 64, 9);
    cut(q, () => rr(q, 38, 38, 24, 24, 4));
  },
  ticket: (q) => {
    rr(q, 3, 22, 94, 56, 8);
    cut(q, () => {
      ci(q, 64, 20, 11);
      ci(q, 64, 80, 11);
      [41, 58].forEach((y) => rr(q, 60.5, y - 4.5, 7, 10, 3.5));
    });
  },
  hour: (q) => {
    rr(q, 18, 6, 64, 12, 6);
    rr(q, 18, 82, 64, 12, 6);
    q.beginPath();
    q.moveTo(26, 20);
    q.lineTo(74, 20);
    q.bezierCurveTo(74, 42, 56, 44, 56, 50);
    q.bezierCurveTo(56, 56, 74, 58, 74, 80);
    q.lineTo(26, 80);
    q.bezierCurveTo(26, 58, 44, 56, 44, 50);
    q.bezierCurveTo(44, 44, 26, 42, 26, 20);
    q.fill();
  },
  car: (q) => {
    q.beginPath();
    q.moveTo(6, 62);
    q.bezierCurveTo(6, 48, 16, 47, 25, 45);
    q.bezierCurveTo(34, 28, 42, 26, 55, 26);
    q.bezierCurveTo(68, 26, 73, 36, 79, 45);
    q.bezierCurveTo(92, 47, 95, 52, 94, 64);
    q.quadraticCurveTo(94, 69, 88, 69);
    q.lineTo(12, 69);
    q.quadraticCurveTo(6, 69, 6, 62);
    q.fill();
    cut(q, () => {
      ci(q, 28, 69, 14.5);
      ci(q, 73, 69, 14.5);
      q.beginPath();
      q.moveTo(35, 45);
      q.quadraticCurveTo(41, 34, 50, 34);
      q.lineTo(50, 45);
      q.fill();
    });
    ci(q, 28, 69, 10);
    ci(q, 73, 69, 10);
  },
  fork: (q) => {
    ci(q, 17, 50, 13);
    ci(q, 82, 20, 13);
    ci(q, 82, 80, 13);
    st(q, 11, (c) => {
      c.moveTo(17, 50);
      c.bezierCurveTo(55, 50, 42, 20, 82, 20);
      c.moveTo(17, 50);
      c.bezierCurveTo(55, 50, 42, 80, 82, 80);
    });
  },
  eye: (q) => {
    q.beginPath();
    q.moveTo(4, 50);
    q.bezierCurveTo(28, 12, 72, 12, 96, 50);
    q.bezierCurveTo(72, 88, 28, 88, 4, 50);
    q.fill();
    cut(q, () => ci(q, 50, 50, 20));
    ci(q, 50, 50, 12);
  },
  shield: (q) => {
    q.beginPath();
    q.moveTo(50, 6);
    q.bezierCurveTo(64, 16, 76, 19, 87, 19);
    q.bezierCurveTo(89, 58, 74, 82, 50, 95);
    q.bezierCurveTo(26, 82, 11, 58, 13, 19);
    q.bezierCurveTo(24, 19, 36, 16, 50, 6);
    q.fill();
    cut(q, () =>
      st(q, 9, (c) => {
        c.moveTo(33, 50);
        c.lineTo(46, 63);
        c.lineTo(68, 38);
      }),
    );
  },
  pin: (q) => {
    q.beginPath();
    q.moveTo(50, 95);
    q.bezierCurveTo(28, 66, 18, 54, 18, 38);
    q.arc(50, 38, 32, Math.PI, 0);
    q.bezierCurveTo(82, 54, 72, 66, 50, 95);
    q.fill();
    cut(q, () => ci(q, 50, 38, 13));
  },
  ask: (q) => {
    rr(q, 7, 10, 86, 62, 18);
    pl(q, [
      [28, 66],
      [28, 90],
      [52, 68],
    ]);
    cut(q, () => {
      [29, 50, 71].forEach((x) => ci(q, x, 41, 6.5));
    });
  },
  loop: (q) =>
    st(q, 15, (c) => {
      c.moveTo(50, 50);
      c.bezierCurveTo(64, 26, 90, 24, 90, 50);
      c.bezierCurveTo(90, 76, 64, 74, 50, 50);
      c.bezierCurveTo(36, 26, 10, 24, 10, 50);
      c.bezierCurveTo(10, 76, 36, 74, 50, 50);
    }),
  card: (q) => {
    rr(q, 6, 20, 88, 60, 10);
    cut(q, () => {
      rr(q, 0, 33, 100, 9, 0);
      rr(q, 16, 58, 24, 8, 4);
    });
  },
  pad: (q) => {
    q.beginPath();
    q.moveTo(28, 26);
    q.lineTo(72, 26);
    q.bezierCurveTo(92, 26, 98, 58, 95, 72);
    q.bezierCurveTo(91, 86, 78, 80, 68, 66);
    q.lineTo(32, 66);
    q.bezierCurveTo(22, 80, 9, 86, 5, 72);
    q.bezierCurveTo(2, 58, 8, 26, 28, 26);
    q.fill();
    cut(q, () => {
      rr(q, 20, 43, 20, 6.5, 3);
      rr(q, 26.8, 36.2, 6.5, 20, 3);
      ci(q, 66, 51, 4.6);
      ci(q, 76, 42, 4.6);
    });
  },
  lens: (q) => {
    ci(q, 42, 42, 35);
    cut(q, () => ci(q, 42, 42, 21));
    st(q, 15, (c) => {
      c.moveTo(69, 69);
      c.lineTo(87, 87);
    });
  },
  hand: (q) => {
    st(q, 13, (c) => {
      c.moveTo(47, 60);
      c.lineTo(41, 17);
      c.moveTo(59, 57);
      c.lineTo(61, 12);
      c.moveTo(71, 61);
      c.lineTo(80, 22);
    });
    st(q, 14, (c) => {
      c.moveTo(43, 80);
      c.quadraticCurveTo(28, 72, 15, 50);
    });
    rr(q, 37, 50, 43, 42, 17);
    cut(q, () => {
      ci(q, 41, 19, 3.4);
      ci(q, 61, 14, 3.4);
      ci(q, 80, 24, 3.4);
      ci(q, 16, 52, 3.4);
      ci(q, 58, 72, 5);
    });
  },
  branch: (q) => {
    ci(q, 50, 50, 17);
    st(q, 8, (c) => {
      for (const [x, y] of [[50, 10], [85, 30], [85, 70], [50, 90], [15, 70], [15, 30]]) {
        c.moveTo(50, 50);
        c.lineTo(x, y);
      }
    });
    for (const [x, y] of [[50, 10], [85, 30], [85, 70], [50, 90], [15, 70], [15, 30]]) ci(q, x, y, 8.5);
    cut(q, () => ci(q, 50, 50, 7));
  },
  mail: (q) => {
    rr(q, 6, 20, 88, 60, 11);
    cut(q, () =>
      st(q, 6.5, (c) => {
        c.moveTo(16, 32);
        c.lineTo(50, 57);
        c.lineTo(84, 32);
      }),
    );
  },
};
const names = Object.keys(SH),
  Z = 160;
// Distance to the edge of the drawing, softened so the glass has no creases.
function field(fn) {
  const o = document.createElement("canvas");
  o.width = o.height = Z;
  const q = o.getContext("2d", { willReadFrequently: true });
  q.setTransform((Z * 0.8) / 100, 0, 0, (Z * 0.8) / 100, Z * 0.1, Z * 0.1);
  q.fillStyle = q.strokeStyle = "#000";
  fn(q);
  const d = q.getImageData(0, 0, Z, Z).data,
    I = 1e9;
  const edt = (f) => {
    const v = new Int32Array(Z),
      z = new Float64Array(Z + 1),
      g = new Float64Array(Z);
    const run = (at, step) => {
      for (let i = 0; i < Z; i++) g[i] = f[at + i * step];
      let k = 0;
      v[0] = 0;
      z[0] = -I;
      z[1] = I;
      for (let i = 1; i < Z; i++) {
        let s;
        do {
          const r = v[k];
          s = (g[i] + i * i - g[r] - r * r) / (2 * i - 2 * r);
        } while (s <= z[k] && --k > -1);
        k++;
        v[k] = i;
        z[k] = s;
        z[k + 1] = I;
      }
      k = 0;
      for (let i = 0; i < Z; i++) {
        while (z[k + 1] < i) k++;
        f[at + i * step] = (i - v[k]) ** 2 + g[v[k]];
      }
    };
    for (let x = 0; x < Z; x++) run(x, Z);
    for (let y = 0; y < Z; y++) run(y * Z, 1);
    return f;
  };
  const A = new Float64Array(Z * Z),
    B = new Float64Array(Z * Z);
  for (let i = 0; i < Z * Z; i++) {
    const a = d[i * 4 + 3] / 255;
    A[i] = a >= 1 ? 0 : a <= 0 ? I : Math.max(0, 0.5 - a) ** 2;
    B[i] = a <= 0 ? 0 : a >= 1 ? I : Math.max(0, a - 0.5) ** 2;
  }
  edt(A);
  edt(B);
  let r = new Float32Array(Z * Z);
  for (let i = 0; i < Z * Z; i++) r[i] = ((Math.sqrt(A[i]) - Math.sqrt(B[i])) * 2.5) / Z;
  for (let n = 0; n < 3; n++)
    for (const a of [1, Z]) {
      const s = new Float32Array(Z * Z);
      for (let y = 0; y < Z; y++)
        for (let x = 0; x < Z; x++) {
          const at = (k) => r[a === 1 ? y * Z + Math.min(Z - 1, Math.max(0, x + k)) : Math.min(Z - 1, Math.max(0, y + k)) * Z + x];
          s[y * Z + x] = (at(-2) + 2 * at(-1) + 3 * at(0) + 2 * at(1) + at(2)) / 9;
        }
      r = s;
    }
  return r;
}
export { SH, Z, field, names };
