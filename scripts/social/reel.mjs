#!/usr/bin/env node
/**
 * Builds the 1080x1920 mp4 for each reel in the plan from its rendered slides
 * (out/<id>/NN.png, 3 s a slide). Run gen.mjs with --plan ./plan-4w.mjs first.
 * Usage: node scripts/social/reel.mjs [id]
 */
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PLAN } from "./plan-4w.mjs";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "out");
mkdirSync(join(OUT, "reels"), { recursive: true });
const only = process.argv[2];
for (const p of PLAN.filter((x) => x.format === "reel" && (!only || x.id === only))) {
  const file = join(OUT, "reels", `${p.id}.mp4`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "1/3", "-i", join(OUT, p.id, "%02d.png"),
    "-vf", "scale=1080:1920,format=yuv420p,fps=30", "-c:v", "libx264", "-r", "30", "-movflags", "+faststart", file]);
  console.log("✓", file);
}
