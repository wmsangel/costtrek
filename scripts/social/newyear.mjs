#!/usr/bin/env node
/**
 * New Year 2027 greeting: post.png (1080x1350) and reel.mp4 (1080x1920, 10 s).
 * Two towns on New Year's Eve, a garland between them and a moving van on the
 * road. No figures, no music. Run through the render lock:
 *   lockf -k /tmp/izn-render.lock node scripts/social/newyear.mjs
 */
import sharp from "sharp";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "social", "newyear2027");
const W = 1080, FPS = 30, SECONDS = 10;
const C = { sky: "#121525", sky2: "#2a2035", accent: "#9c5a3a", warm: "#e3a07f", gold: "#ffd27a", town: "#232838", town2: "#2d3346", snow: "#f4f5fa" };
const FONT = "IBM Plex Sans";

/** 0..1 with a soft landing, starting at `from` seconds. */
const ease = (t, from, len = 0.7) => 1 - (1 - Math.min(1, Math.max(0, (t - from) / len))) ** 3;
/** Small overshoot for things that drop or pop up. */
const back = (t, from, len = 0.7) => {
  const p = Math.min(1, Math.max(0, (t - from) / len)) - 1;
  return 1 + 2.2 * p ** 3 + 1.2 * p ** 2;
};
const rnd = (n) => Math.abs(Math.sin(n * 91.7 + 13.1) * 43758.5453) % 1;
const text = (x, y, s, size, weight, fill, extra = "") =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="${FONT}" font-weight="${weight}" font-size="${size}" fill="${fill}" ${extra}>${s}</text>`;
/** Text that slides in from the side (starts outside the frame). */
const slide = (t, from, dir, body) => (t < from ? "" : `<g transform="translate(${((1 - ease(t, from)) * dir * W).toFixed(1)},0)">${body}</g>`);

function town(t, x0, ground, seed, from) {
  const widths = [92, 120, 84, 104], heights = [210, 330, 260, 180];
  let x = x0, out = "";
  widths.forEach((bw, i) => {
    const h = heights[(i + seed) % 4];
    const rise = back(t, from + i * 0.18);
    const top = ground - h * rise;
    out += `<rect x="${x}" y="${top}" width="${bw - 8}" height="${h * rise}" rx="6" fill="${i % 2 ? C.town2 : C.town}"/>
      <rect x="${x - 4}" y="${top - 10}" width="${bw}" height="14" rx="7" fill="${C.snow}" opacity="${t > from + i * 0.18 ? 0.92 : 0}"/>`;
    const cols = Math.floor((bw - 28) / 26);
    for (let r = 0; r < Math.floor((h - 50) / 46); r++)
      for (let c = 0; c < cols; c++) {
        const id = seed * 1000 + i * 100 + r * 10 + c;
        if (t < 2 + rnd(id) * 4) continue; // windows light up one by one
        out += `<rect x="${x + 14 + c * 26}" y="${top + 24 + r * 46}" width="14" height="22" rx="3" fill="${C.gold}"/>`;
      }
    x += bw;
  });
  return out;
}

/** Garland on a sagging curve: the wire draws first, then bulbs pop on it. */
function garland(t, y, sag) {
  const pt = (u) => [70 + u * (W - 140), y + sag * 4 * u * (1 - u)];
  const drawn = ease(t, 2.4, 1.6);
  const wire = Array.from({ length: 61 }, (_, i) => i / 60).filter((u) => u <= drawn).map((u) => pt(u).join(",")).join(" ");
  let out = `<polyline points="${wire}" fill="none" stroke="${C.warm}" stroke-width="4"/>`;
  const colors = [C.gold, C.accent, "#7fb89a", C.snow];
  for (let i = 0; i < 15; i++) {
    const u = (i + 0.5) / 15, from = 3 + i * 0.09;
    if (t < from) continue;
    const [bx, by] = pt(u);
    const r = 13 * back(t, from, 0.4) * (1 + 0.12 * Math.sin(t * 5 + i * 1.9));
    out += `<circle cx="${bx}" cy="${by + 20}" r="${r.toFixed(1)}" fill="${colors[i % 4]}"/><rect x="${bx - 4}" y="${by}" width="8" height="10" fill="${C.warm}"/>`;
  }
  return out;
}

function van(t, ground) {
  if (t < 3.2) return "";
  const x = -240 + ease(t, 3.2, 3.6) * 660; // drives from the left town to the middle
  const spin = (x / 26) * (180 / Math.PI);
  const wheel = (cx) => `<g transform="translate(${cx},-4) rotate(${spin.toFixed(0)})"><circle r="26" fill="#0b0d16"/><circle r="10" fill="#8b90a0"/><rect x="-2" y="-22" width="4" height="44" fill="#8b90a0"/></g>`;
  return `<g transform="translate(${x.toFixed(1)},${ground + 62})">
    <rect x="0" y="-112" width="150" height="100" rx="12" fill="${C.accent}"/>
    <path d="M154 -82 h46 q18 0 26 20 l12 26 v24 h-84 z" fill="${C.warm}"/>
    <rect x="166" y="-72" width="34" height="28" rx="5" fill="${C.sky}"/>
    <rect x="46" y="-152" width="54" height="40" rx="4" fill="#c89565"/><rect x="70" y="-152" width="7" height="40" fill="${C.gold}"/>
    ${wheel(44)}${wheel(188)}</g>`;
}

function frame(t, H) {
  const tall = H > 1500;
  // Reels keep the top and the bottom clear of the app's own controls.
  const y = tall
    ? { digits: 500, head: 650, sub: 725, wire: 800, ground: 1310, wish: 1485, site: 1565 }
    : { digits: 285, head: 400, sub: 462, wire: 505, ground: 1010, wish: 1170, site: 1245 };
  let snow = "";
  for (let i = 0; i < 110; i++) {
    const sy = (rnd(i) * H + t * (60 + rnd(i + 7) * 90)) % H;
    const sx = rnd(i + 3) * W + Math.sin(t * 1.4 + i) * 14;
    snow += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(2 + rnd(i + 11) * 3.5).toFixed(1)}" fill="${C.snow}" opacity="0.75"/>`;
  }
  let digits = "";
  [..."2027"].forEach((d, i) => {
    const from = 0.15 + i * 0.22;
    if (t >= from) digits += text(225 + i * 210, y.digits - (1 - back(t, from, 0.8)) * (y.digits + 200), d, 290, 700, C.gold);
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky}"/><stop offset="1" stop-color="${C.sky2}"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#s)"/>
    ${snow}
    ${digits}
    ${slide(t, 1.1, -1, text(W / 2, y.head, "New year. New city?", 76, 700, C.snow))}
    ${slide(t, 1.5, 1, text(W / 2, y.sub, "Or the same one, with new plans.", 40, 500, C.warm))}
    ${town(t, 56, y.ground, 0, 0.9)}${town(t, 624, y.ground, 2, 1.2)}
    <rect x="0" y="${y.ground}" width="${W}" height="${H - y.ground}" fill="#1a1d2b"/>
    <rect x="0" y="${y.ground}" width="${W}" height="14" fill="${C.snow}"/>
    <line x1="0" y1="${y.ground + 70}" x2="${W}" y2="${y.ground + 70}" stroke="#565c70" stroke-width="6" stroke-dasharray="34 26"/>
    ${garland(t, y.wire, 110)}
    ${van(t, y.ground)}
    ${slide(t, 5.6, -1, text(W / 2, y.wish, "Happy New Year from CostTrek", 58, 700, C.snow))}
    ${slide(t, 6.1, 1, text(W / 2, y.site, "costtrek.com", 40, 600, C.warm, 'letter-spacing="2"'))}
  </svg>`;
}

const png = (t, H) => sharp(Buffer.from(frame(t, H))).png().toBuffer();
await sharp(await png(SECONDS, 1350)).toFile(join(OUT, "post.png"));
const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-",
  "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", join(OUT, "reel.mp4")], { stdio: ["pipe", "inherit", "inherit"] });
const done = new Promise((ok, fail) => ff.on("close", (c) => (c ? fail(new Error(`ffmpeg ${c}`)) : ok())));
for (let n = 0; n < SECONDS * FPS; n++) if (!ff.stdin.write(await png(n / FPS, 1920))) await once(ff.stdin, "drain");
ff.stdin.end();
await done;
