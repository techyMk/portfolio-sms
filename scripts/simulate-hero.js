/**
 * Generates the hero imagery from a real 2D fluid simulation:
 * lattice-Boltzmann (D2Q9, BGK) flow past a circular cylinder, unsteady
 * vortex shedding. Two renders:
 *   public/assets/images/hero-plate.png  — velocity magnitude, full domain
 *   public/assets/images/hero-cfd.png    — near-wake vorticity, 5:4 crop
 * Colormaps use the site's thermal ramp tokens so the figures belong to the
 * design system. Deterministic (fixed seed perturbation, fixed step count).
 *
 * Run: node scripts/simulate-hero.js [steps]
 */

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

/* ---------------- simulation parameters ---------------- */

const NX = 480;
const NY = 200;
const CX = 96; // cylinder center
const CYC = 99; // half-cell off-center: breaks symmetry so shedding onsets
const R = 18; // radius → d = 36 cells
const U0 = 0.08; // inlet velocity (lattice units)
const TAU = 0.554; // relaxation time → nu = (TAU-0.5)/3
const STEPS = Number(process.argv[2] || 12000);

const NU = (TAU - 0.5) / 3;
const RE = Math.round((U0 * 2 * R) / NU);

/* D2Q9 */
const W = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36];
const EX = [0, 1, 0, -1, 0, 1, -1, -1, 1];
const EY = [0, 0, 1, 0, -1, 1, 1, -1, -1];
const OPP = [0, 3, 4, 1, 2, 7, 8, 5, 6];

const N = NX * NY;
let f = new Float32Array(N * 9);
let f2 = new Float32Array(N * 9);
const solid = new Uint8Array(N);
const rho = new Float32Array(N);
const ux = new Float32Array(N);
const uy = new Float32Array(N);

for (let y = 0; y < NY; y++) {
  for (let x = 0; x < NX; x++) {
    const dx = x - CX;
    const dy = y - CYC;
    if (dx * dx + dy * dy <= R * R) solid[y * NX + x] = 1;
  }
}

function equilibrium(i, r, vx, vy) {
  const eu = EX[i] * vx + EY[i] * vy;
  const u2 = vx * vx + vy * vy;
  return W[i] * r * (1 + 3 * eu + 4.5 * eu * eu - 1.5 * u2);
}

// init: uniform flow + a small deterministic shear perturbation to trip
// the shedding instability early
for (let y = 0; y < NY; y++) {
  for (let x = 0; x < NX; x++) {
    const idx = y * NX + x;
    const vy0 = 0.003 * Math.sin((2 * Math.PI * x) / NX);
    for (let i = 0; i < 9; i++) {
      f[idx * 9 + i] = equilibrium(i, 1, U0, vy0);
    }
  }
}

function step(t) {
  // inlet ramp-up avoids an initial pressure shock
  const uin = U0 * Math.min(1, t / 600);

  // collision (BGK) + macroscopic
  for (let idx = 0; idx < N; idx++) {
    if (solid[idx]) continue;
    const base = idx * 9;
    let r = 0,
      mx = 0,
      my = 0;
    for (let i = 0; i < 9; i++) {
      const fi = f[base + i];
      r += fi;
      mx += fi * EX[i];
      my += fi * EY[i];
    }
    const vx = mx / r;
    const vy = my / r;
    rho[idx] = r;
    ux[idx] = vx;
    uy[idx] = vy;
    const u2 = vx * vx + vy * vy;
    for (let i = 0; i < 9; i++) {
      const eu = EX[i] * vx + EY[i] * vy;
      const feq = W[i] * r * (1 + 3 * eu + 4.5 * eu * eu - 1.5 * u2);
      f[base + i] += (feq - f[base + i]) / TAU;
    }
  }

  // streaming (periodic in y) with bounce-back at solids.
  // Solid cells must NOT act as sources — they hold no valid populations.
  for (let y = 0; y < NY; y++) {
    for (let x = 0; x < NX; x++) {
      const idx = y * NX + x;
      if (solid[idx]) continue;
      const base = idx * 9;
      for (let i = 0; i < 9; i++) {
        const xs = x + EX[i];
        const ys = (y + EY[i] + NY) % NY;
        if (xs < 0 || xs >= NX) continue;
        const dst = ys * NX + xs;
        if (solid[dst]) {
          f2[base + OPP[i]] = f[base + i];
        } else {
          f2[dst * 9 + i] = f[base + i];
        }
      }
    }
  }
  const tmp = f;
  f = f2;
  f2 = tmp;

  // inlet: equilibrium at (uin, 0); outlet: zero-gradient copy
  for (let y = 0; y < NY; y++) {
    const inIdx = y * NX;
    const outIdx = y * NX + NX - 1;
    const srcIdx = y * NX + NX - 2;
    for (let i = 0; i < 9; i++) {
      f[inIdx * 9 + i] = equilibrium(i, 1, uin, 0);
      f[outIdx * 9 + i] = f[srcIdx * 9 + i];
    }
  }
}

console.log(`LBM D2Q9 ${NX}x${NY}, Re=${RE}, tau=${TAU}, steps=${STEPS}`);
const t0 = Date.now();
for (let t = 0; t < STEPS; t++) {
  step(t);
  if (t % 2000 === 0) {
    console.log(`  step ${t}  (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  }
}
console.log(`done in ${((Date.now() - t0) / 1000).toFixed(0)}s`);

/* ---------------- fields ---------------- */

const speed = new Float32Array(N);
for (let i = 0; i < N; i++) {
  speed[i] = Math.hypot(ux[i], uy[i]);
}

const vort = new Float32Array(N);
for (let y = 1; y < NY - 1; y++) {
  for (let x = 1; x < NX - 1; x++) {
    const idx = y * NX + x;
    vort[idx] =
      (uy[idx + 1] - uy[idx - 1]) / 2 - (ux[idx + NX] - ux[idx - NX]) / 2;
  }
}

/* ---------------- color ---------------- */

function hex(c) {
  return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
}
function rampAt(stops, t) {
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      const [t0s, c0] = stops[i - 1];
      const [t1s, c1] = stops[i];
      const u = (t - t0s) / (t1s - t0s || 1);
      return [
        c0[0] + (c1[0] - c0[0]) * u,
        c0[1] + (c1[1] - c0[1]) * u,
        c0[2] + (c1[2] - c0[2]) * u,
      ];
    }
  }
  return stops[stops.length - 1][1];
}

// site thermal ramp: canvas → indigo → rose → amber → pale.
// Stops placed so the freestream (|u| = U0 → t ≈ 0.67) reads indigo and
// rose/amber are reserved for accelerated shoulder flow and vortex cores.
const SPEED_STOPS = [
  [0.0, hex("#0b0e13")],
  [0.4, hex("#2b3763")],
  [0.67, hex("#4c5a96")],
  [0.8, hex("#c65f63")],
  [0.92, hex("#f5a147")],
  [1.0, hex("#ffdda6")],
];

// diverging for vorticity: indigo ↔ canvas ↔ amber
const VORT_STOPS = [
  [0.0, hex("#5f74c9")],
  [0.28, hex("#33406e")],
  [0.5, hex("#101319")],
  [0.72, hex("#a35c2f")],
  [1.0, hex("#f5a147")],
];

/* ---------------- rendering ---------------- */

function sample(field, x, y) {
  // bilinear, clamped
  const x0 = Math.max(0, Math.min(NX - 2, Math.floor(x)));
  const y0 = Math.max(0, Math.min(NY - 2, Math.floor(y)));
  const fx = Math.max(0, Math.min(1, x - x0));
  const fy = Math.max(0, Math.min(1, y - y0));
  const i00 = y0 * NX + x0;
  return (
    field[i00] * (1 - fx) * (1 - fy) +
    field[i00 + 1] * fx * (1 - fy) +
    field[i00 + NX] * (1 - fx) * fy +
    field[i00 + NX + 1] * fx * fy
  );
}

function inCylinder(x, y, pad = 0) {
  const dx = x - CX;
  const dy = y - CYC;
  return dx * dx + dy * dy <= (R + pad) * (R + pad);
}

const BG = hex("#0e1114");
const RING = hex("#9aa4ae");

function render(outW, outH, x0, y0, x1, y1, colorAt) {
  const px = new Uint8Array(outW * outH * 3);
  for (let j = 0; j < outH; j++) {
    const sy = y0 + ((j + 0.5) / outH) * (y1 - y0);
    for (let i = 0; i < outW; i++) {
      const sx = x0 + ((i + 0.5) / outW) * (x1 - x0);
      let c;
      if (inCylinder(sx, sy)) {
        // solid body: canvas fill with a thin annotation ring
        c = inCylinder(sx, sy) && !inCylinder(sx, sy, -1.2) ? RING : BG;
      } else {
        c = colorAt(sx, sy);
      }
      const o = (j * outW + i) * 3;
      px[o] = Math.max(0, Math.min(255, Math.round(c[0])));
      px[o + 1] = Math.max(0, Math.min(255, Math.round(c[1])));
      px[o + 2] = Math.max(0, Math.min(255, Math.round(c[2])));
    }
  }
  return px;
}

/* ---------------- PNG encoding (truecolor, Sub filter) ---------------- */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, "ascii");
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}
function writePNG(file, w, h, rgb) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // truecolor
  const stride = w * 3;
  const raw = Buffer.alloc((stride + 1) * h);
  for (let y = 0; y < h; y++) {
    const ro = y * (stride + 1);
    raw[ro] = 1; // Sub filter — smooth gradients compress well
    for (let x = 0; x < stride; x++) {
      const cur = rgb[y * stride + x];
      const left = x >= 3 ? rgb[y * stride + x - 3] : 0;
      raw[ro + 1 + x] = (cur - left) & 0xff;
    }
  }
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  fs.writeFileSync(file, png);
  console.log(`${file}  ${w}x${h}  ${(png.length / 1024).toFixed(0)} KB`);
}

/* ---------------- outputs ---------------- */

const outDir = path.join(__dirname, "..", "public", "assets", "images");

// Plate: full domain, velocity magnitude normalized by ~1.5 U0
const platePx = render(1440, 600, 0, 0, NX, NY, (x, y) => {
  const s = sample(speed, x, y) / (1.5 * U0);
  return rampAt(SPEED_STOPS, s);
});
writePNG(path.join(outDir, "hero-plate.png"), 1440, 600, platePx);

// Companion: near-wake vorticity, 5:4 crop around the cylinder
const vmax = 0.28 * U0; // symmetric clip for the diverging map
const cw = 235; // crop width in cells → 5:4 with height 188
const chh = 188;
const cx0 = CX - 52;
const cy0 = CYC - chh / 2;
const vortPx = render(1000, 800, cx0, cy0, cx0 + cw, cy0 + chh, (x, y) => {
  const v = sample(vort, x, y) / vmax;
  return rampAt(VORT_STOPS, 0.5 + 0.5 * Math.max(-1, Math.min(1, v)));
});
writePNG(path.join(outDir, "hero-cfd.png"), 1000, 800, vortPx);

console.log(`Re=${RE} — use this number in the caption`);
