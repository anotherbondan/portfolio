export const colorThemeStorageKey = "color-theme";
export const colorThemes = [
  "amethyst",
  "sapphire",
  "emerald",
  "topaz",
  "ruby",
] as const;
export type ColorTheme = (typeof colorThemes)[number];

export function isColorTheme(value: string | null): value is ColorTheme {
  return colorThemes.some((theme) => theme === value);
}
