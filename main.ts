// STORM LANTERN — Archipelago Rescue (make.fun entry, Node 22, stdlib only).
// Hands in the static game: copies game/ and screenshots/ beside this file into
// the output directory and writes dossier.json with the vendored make.fun library.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Scorer caps above: at most 4 screenshots, 256 KiB each; game-tree limits as handed out.
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("STORM LANTERN dossier written to", join(out, "dossier.json"));
} catch (err) {
  console.error("main.ts: no dossier.json written:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
}
