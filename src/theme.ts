import type { Palette } from "./palettes.ts";
import { semanticTokenColors, tokenColors } from "./syntax-colors.ts";
import { workbenchColors } from "./workbench-colors.ts";

export interface Theme {
  name: string;
  type: "dark";
  semanticHighlighting: boolean;
  colors: Record<string, string>;
  semanticTokenColors: ReturnType<typeof semanticTokenColors>;
  tokenColors: ReturnType<typeof tokenColors>;
}

/**
 * @param palette - The colors to build the theme from.
 * @returns A VS Code color theme.
 */
export function createTheme(palette: Palette): Theme {
  return {
    colors: workbenchColors(palette),
    name: palette.label,
    semanticHighlighting: true,
    semanticTokenColors: semanticTokenColors(palette),
    tokenColors: tokenColors(palette),
    type: "dark",
  };
}
