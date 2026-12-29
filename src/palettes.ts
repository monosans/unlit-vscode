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
 * close in OKLCH lightness: 0.76 to 0.86, a bit higher in the bright theme and
 * 0.11 lower in the dim one. Their chroma is 0.125 or less, because a
 * wide-gamut panel without color management oversaturates sRGB colors.
 */
export const PALETTES = {
  unlit: {
    blue: "#83BDF8",
    blueFill: "#224A71",
    blueFillHover: "#295B8B",
    blueSelection: "#17395A",
    border: "#262626",
    borderStrong: "#383838",
    green: "#92D094",
    label: "Unlit OLED",
    orange: "#F0AE77",
    pink: "#EBA6C6",
    punctuation: "#A8A8A8",
    raised: "#101010",
    raisedStrong: "#1C1C1C",
    red: "#F68F90",
    selection: "#2A7FD9",
    teal: "#77CFCF",
    text: "#CCCCCC",
    textBright: "#E6E6E6",
    textDim: "#9E9E9E",
    textFaint: "#666666",
    textMuted: "#8A8A8A",
    violet: "#C8A5F0",
    yellow: "#E7D087",
  },
  "unlit-bright": {
    blue: "#9FCEFC",
    blueFill: "#295B8B",
    blueFillHover: "#32669A",
    blueSelection: "#1B4A76",
    border: "#3D3D3D",
    borderStrong: "#5A5A5A",
    green: "#ABDFAC",
    label: "Unlit OLED Bright",
    orange: "#FBC294",
    pink: "#F7BBD6",
    punctuation: "#C2C2C2",
    raised: "#161616",
    raisedStrong: "#2A2A2A",
    red: "#FDA7A6",
    selection: "#3A93F0",
    teal: "#96DFDE",
    text: "#E0E0E0",
    textBright: "#FFFFFF",
    textDim: "#B8B8B8",
    textFaint: "#7D7D7D",
    textMuted: "#A6A6A6",
    violet: "#D7BAFA",
    yellow: "#F6E2A5",
  },
  "unlit-dim": {
    blue: "#6A99CA",
    blueFill: "#1B3C5D",
    blueFillHover: "#224A71",
    blueSelection: "#0E2D4A",
    border: "#222222",
    borderStrong: "#333333",
    green: "#78AA79",
    label: "Unlit OLED Dim",
    orange: "#C48E61",
    pink: "#C088A2",
    punctuation: "#8E8E8E",
    raised: "#0E0E0E",
    raisedStrong: "#191919",
    red: "#C87474",
    selection: "#2368B3",
    teal: "#62AAA9",
    text: "#A6A6A6",
    textBright: "#C4C4C4",
    textDim: "#8A8A8A",
    textFaint: "#5C5C5C",
    textMuted: "#7E7E7E",
    violet: "#A386C4",
    yellow: "#C0AD72",
  },
} satisfies Record<string, Palette>;
