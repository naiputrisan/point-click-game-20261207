// Miso and the Midnight Lighthouse — hand-in program.
// Copies the static game in game/ and the maker's screenshots in
// screenshots/ into the output directory, then writes dossier.json there
// with the vendored make.fun library so the judge can read the entry.
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "game"), join(outDir, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
  console.log("Miso and the Midnight Lighthouse: dossier.json written to " + outDir + " (" + dossier.length + " bytes)");
} catch (err) {
  if (err instanceof DossierError) {
    console.error("main.ts: buildDossier refused this entry: " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
