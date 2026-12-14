// Fishy Catch hand-in program (Node 22+, standard library only, offline).
// Copies game/ and screenshots/ beside this file into the output
// directory and writes dossier.json with the kit's vendored library,
// exactly as the make.fun fishing bounty requires. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), {
    recursive: true,
  });
}

// The scorer's caps: text size shapes the dossier bytes; the rest
// refuse an entry the scorer would refuse anyway (over 4 screenshots
// or one over 256 KiB, an oversized game tree or path).
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("Fishy Catch dossier written to", out);
