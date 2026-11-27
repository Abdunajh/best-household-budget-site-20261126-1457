// Hearth & Ledger — entrypoint: hand the site in.
// Copies app/ and screenshots/ into the output directory and writes
// dossier.json with buildDossier, exactly as the scorer recomputes it.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function main() {
  for (const needed of ["app", "screenshots"]) {
    if (!existsSync(join(repoRoot, needed))) {
      throw new Error("Missing " + needed + "/ in " + repoRoot);
    }
  }
  mkdirSync(outDir, { recursive: true });
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }
  cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
  cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);
  console.log("Wrote " + outDir + "/dossier.json (" + dossier.length + " bytes)");
}

main();
