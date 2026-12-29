export const BLACK = "#000000";
export const TRANSPARENT = "#00000000";
const WHITE = "#FFFFFF";

/** White layers that lighten whatever is below them. */
export const OVERLAY = {
  active: `${WHITE}26`,
  faint: `${WHITE}0D`,
  hover: `${WHITE}14`,
  strong: `${WHITE}40`,
};

/**
 * @param hex - `#RRGGBB`, or `#RRGGBBAA` with the alpha left out of the result.
 * @returns The red, green and blue channels, from 0 to 255.
 */
export function channels(hex: string): number[] {
  return [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));
}

/**
 * @param base - The color to start from, `#RRGGBB`.
 * @param color - The color to mix in, `#RRGGBB`.
 * @param amount - How much of `color` to take, from 0 to 1.
 * @returns The opaque mix, `#RRGGBB`.
 */
export function mix(base: string, color: string, amount: number): string {
  const over = channels(color);
  const mixed = channels(base).map((channel, index) =>
    Math.round(channel + ((over[index] ?? 0) - channel) * amount)
      .toString(16)
      .padStart(2, "0"),
  );
  return `#${mixed.join("")}`.toUpperCase();
}

/**
 * @param color - An accent color.
 * @returns A background with a hint of the color, dark enough for text.
 */
export function tint(color: string): string {
  return mix(BLACK, color, 0.15);
}

/**
 * @param color - An accent color.
 * @returns Its bright version for the terminal.
 */
export function lighten(color: string): string {
  return mix(color, WHITE, 0.3);
}
