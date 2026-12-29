import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { BLACK, channels, mix } from "../color.ts";
import type { Palette } from "../palettes.ts";
import { PALETTES } from "../palettes.ts";
import { createTheme } from "../theme.ts";

const ACCENTS = [
  "red",
  "orange",
  "yellow",
  "green",
  "teal",
  "blue",
  "violet",
  "pink",
] as const satisfies (keyof Palette)[];

/** What fills most of the window, so its pixels have to stay off. */
const LARGE_SURFACES = [
  "activityBar.background",
  "editor.background",
  "editorGroupHeader.tabsBackground",
  "editorGutter.background",
  "editorPane.background",
  "modernActivityBar.background",
  "modernSideBar.background",
  "modernUI.shellBackground",
  "panel.background",
  "sideBar.background",
  "statusBar.background",
  "surface.background",
  "terminal.background",
  "titleBar.activeBackground",
  "welcomePage.background",
];

function luminance(color: string): number {
  const [red = 0, green = 0, blue = 0] = channels(color).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/**
 * @param one - An opaque color.
 * @param other - An opaque color.
 * @returns Their WCAG contrast ratio.
 */
function contrast(one: string, other: string): number {
  const [dark = 0, light = 0] = [luminance(one), luminance(other)].toSorted((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}

/**
 * @param color - A color that may be transparent.
 * @param below - The opaque color under it.
 * @returns What it looks like there, as an opaque color.
 */
function flatten(color: string, below: string = BLACK): string {
  const alpha = color.length === 9 ? Number.parseInt(color.slice(7), 16) / 255 : 1;
  return mix(below, color, alpha);
}

/**
 * @param colors - The interface colors of a theme.
 * @returns The keys of the text colors that are hard to read on their own background.
 */
function unreadableText(colors: Record<string, string>): string[] {
  return Object.entries(colors)
    .filter(([key, foreground]) => {
      const background = colors[key.replace(/oreground$/u, "ackground")];
      if (!key.endsWith("oreground") || background == null || key.includes("disabled")) {
        return false;
      }
      const below = flatten(background);
      return contrast(flatten(foreground, below), below) < 4.5;
    })
    .map(([key]) => key);
}

/**
 * @param color - A gray that may be transparent, on black.
 * @returns Whether it is one of the grays that show bands or smear, 1 to 5%.
 */
function isNearBlack(color: string): boolean {
  const [level = 0] = channels(flatten(color));
  return level > 0 && level <= 0.05 * 255;
}

describe.each(Object.entries(PALETTES))("%s", (_id, palette) => {
  const theme = createTheme(palette);
  const selection = flatten(theme.colors["editor.selectionBackground"] ?? "");
  const syntax = [
    ...theme.tokenColors.flatMap(({ settings }) => settings.foreground ?? []),
    ...Object.values(theme.semanticTokenColors),
  ];

  it("has only valid colors", () => {
    expect(
      [...Object.values(theme.colors), ...syntax].filter(
        (color) => !/^#(?:[\dA-F]{2}){3,4}$/u.test(color),
      ),
    ).toStrictEqual([]);
  });

  it("keeps large surfaces black", () => {
    expect(LARGE_SURFACES.filter((key) => theme.colors[key] !== BLACK)).toStrictEqual([]);
  });

  it("has readable code", () => {
    expect(contrast(palette.text, BLACK)).toBeGreaterThan(7);
    expect(syntax.filter((color) => contrast(color, BLACK) < 4.5)).toStrictEqual([]);
    expect(contrast(palette.textFaint, BLACK)).toBeGreaterThan(3);
  });

  it("has readable code in a selection", () => {
    expect(syntax.filter((color) => contrast(color, selection) < 3)).toStrictEqual([]);
    expect(contrast(palette.text, selection)).toBeGreaterThan(4.5);
  });

  it.each(["inserted", "removed"])("has readable %s code in a diff", (change) => {
    const { [`diffEditor.${change}LineBackground`]: lineColor = BLACK } = theme.colors;
    const { [`diffEditor.${change}TextBackground`]: wordColor = BLACK } = theme.colors;
    const line = flatten(lineColor);
    const word = flatten(wordColor, line);

    expect(contrast(line, BLACK)).toBeGreaterThan(1.15);
    expect(syntax.filter((color) => contrast(color, word) < 3)).toStrictEqual([]);
  });

  it("has readable text on every background of the interface", () => {
    expect(unreadableText(theme.colors)).toStrictEqual([]);
  });

  it("has a readable selected row and popups", () => {
    expect.hasAssertions();

    for (const color of [palette.text, palette.textDim, palette.textMuted]) {
      expect(contrast(color, palette.raised)).toBeGreaterThan(4.5);
    }

    expect(contrast(palette.textBright, palette.blueSelection)).toBeGreaterThan(4.5);
    expect(contrast(palette.textBright, palette.blueFillHover)).toBeGreaterThan(4.5);
  });

  it("has a border that shows next to black", () => {
    expect(contrast(palette.border, BLACK)).toBeGreaterThan(1.25);
    expect(contrast(palette.borderStrong, palette.raised)).toBeGreaterThan(1.4);
  });

  it("repeats no accent", () => {
    expect(new Set(ACCENTS.map((name) => palette[name]))).toHaveLength(ACCENTS.length);
  });
});

describe("the extension", () => {
  it("lists every theme in package.json", () => {
    const manifest = JSON.parse(readFileSync("package.json", "utf8")) as {
      contributes: { themes: { label: string; path: string }[] };
    };

    expect(manifest.contributes.themes.map(({ label, path }) => [path, label])).toStrictEqual(
      Object.entries(PALETTES).map(([id, { label }]) => [`./themes/${id}-color-theme.json`, label]),
    );
  });

  it("keeps near-black grays out of the WOLED and laptop themes", () => {
    const fills = [PALETTES["unlit-woled"], PALETTES["unlit-laptop-oled"]].flatMap((palette) => [
      palette.raised,
      palette.raisedStrong,
      palette.highlight,
      palette.lineHighlight,
    ]);

    expect(fills.filter((color) => isNearBlack(color))).toStrictEqual([]);
  });
});
