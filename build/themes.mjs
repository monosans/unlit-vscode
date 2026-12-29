// Writes the themes that package.json lists, from the palettes in src.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

import { PALETTES } from "../src/palettes.ts";
import { createTheme } from "../src/theme.ts";

rmSync("themes", { force: true, recursive: true });
mkdirSync("themes");
for (const [id, palette] of Object.entries(PALETTES)) {
  writeFileSync(`themes/${id}-color-theme.json`, JSON.stringify(createTheme(palette)));
}
