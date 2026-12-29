import { BLACK, TRANSPARENT } from "./color.ts";

/** What the themes differ in. Large surfaces are black in all of them. */
export interface Palette {
  /** The label in the theme picker. */
  label: string;
  text: string;
  /** Text on a filled background, headings and the cursor. */
  textBright: string;
  /** Secondary text. */
  textDim: string;
  /** Comments, and labels that never leave the screen. */
  textMuted: string;
  /** Line numbers, suggestions and disabled items. */
  textFaint: string;
  punctuation: string;
  /** Popups and inputs. */
  raised: string;
  /** The active tab and selected rows. */
  raisedStrong: string;
  border: string;
  /** Borders of popups and inputs. */
  borderStrong: string;
  /** A transparent layer over rows and ranges that stand out a little. */
  highlight: string;
  lineHighlight: string;
  lineHighlightBorder: string;
  /** Selected code, used with transparency. */
  selection: string;
  blueSelection: string;
  blueFill: string;
  blueFillHover: string;
  red: string;
  orange: string;
  yellow: string;
  green: string;
  teal: string;
  blue: string;
  violet: string;
  pink: string;
}

/*
 * An accent has the same hue in every theme. Within a theme the accents are
 * close in OKLCH lightness, 0.76 to 0.88. Their chroma is 0.12 or less, because
 * a wide-gamut panel without color management oversaturates sRGB colors.
 */
export const PALETTES = {
  /*
   * Pixels are slow to go from off to a gray of 1 to 5%, which smears when
   * the page moves, so every gray is lighter than that. Letters are small and
   * the glass often reflects, so the text is brighter, the secondary text most.
   */
  "unlit-laptop-oled": {
    blue: "#8CC2F8",
    blueFill: "#244A6F",
    blueFillHover: "#2C5B89",
    blueSelection: "#193959",
    border: "#303030",
    borderStrong: "#4A4A4A",
    green: "#9BD49C",
    highlight: "#FFFFFF1A",
    label: "Unlit Laptop OLED",
    lineHighlight: "#FFFFFF1A",
    lineHighlightBorder: TRANSPARENT,
    orange: "#F1B482",
    pink: "#EDADCA",
    punctuation: "#B4B4B4",
    raised: "#1A1A1A",
    raisedStrong: "#282828",
    red: "#F69797",
    selection: "#307FD5",
    teal: "#83D3D2",
    text: "#D6D6D6",
    textBright: "#EDEDED",
    textDim: "#B0B0B0",
    textFaint: "#757575",
    textMuted: "#9C9C9C",
    violet: "#CBABF1",
    yellow: "#EAD592",
  },
  /*
   * Without a polarizer, light in the room turns black gray, so borders and
   * popups stand out more. The gamut is the widest, so the accents are the
   * least saturated.
   */
  "unlit-qd-oled": {
    blue: "#8CBDEF",
    blueFill: "#264A6E",
    blueFillHover: "#2E5B87",
    blueSelection: "#1A3957",
    border: "#333333",
    borderStrong: "#4A4A4A",
    green: "#99CD9B",
    highlight: "#FFFFFF12",
    label: "Unlit QD-OLED",
    lineHighlight: "#FFFFFF12",
    lineHighlightBorder: TRANSPARENT,
    orange: "#E9B183",
    pink: "#E5AAC5",
    punctuation: "#ACACAC",
    raised: "#161616",
    raisedStrong: "#242424",
    red: "#ED9595",
    selection: "#3480D2",
    teal: "#84CDCC",
    text: "#CCCCCC",
    textBright: "#E6E6E6",
    textDim: "#A6A6A6",
    textFaint: "#707070",
    textMuted: "#929292",
    violet: "#C5A8E8",
    yellow: "#E4D093",
  },
  /*
   * Grays of 1 to 5% can show vertical bands, so popups are black inside a
   * clear border and the current line has an outline. Saturated colors lose
   * brightness to the white subpixel, so the accents are the lightest.
   */
  "unlit-woled": {
    blue: "#8CC3FC",
    blueFill: "#234A70",
    blueFillHover: "#2B5B8A",
    blueSelection: "#183959",
    border: "#2A2A2A",
    borderStrong: "#474747",
    green: "#9BD69C",
    highlight: "#FFFFFF1A",
    label: "Unlit WOLED",
    lineHighlight: TRANSPARENT,
    lineHighlightBorder: "#2A2A2A",
    orange: "#F4B581",
    pink: "#F0AECC",
    punctuation: "#A8A8A8",
    raised: BLACK,
    raisedStrong: "#222222",
    red: "#FA9798",
    selection: "#2E7FD7",
    teal: "#82D5D5",
    text: "#CCCCCC",
    textBright: "#E6E6E6",
    textDim: "#9E9E9E",
    textFaint: "#696969",
    textMuted: "#8C8C8C",
    violet: "#CEACF4",
    yellow: "#EDD792",
  },
} satisfies Record<string, Palette>;
