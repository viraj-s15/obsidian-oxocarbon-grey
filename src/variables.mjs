import { grey, accent, syntax } from 'oxocarbon-grey/src/palette.mjs';

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

export const rgb = (hex) => channels(hex).join(', ');

export const alpha = (hex, opacity) =>
  hex +
  Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0');

export const hsl = (hex) => {
  const [r, g, b] = channels(hex).map((c) => c / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l: Math.round(l * 100) };
  const s = d / (1 - Math.abs(2 * l - 1));
  const sector = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: Math.round(((sector * 60) + 360) % 360), s: Math.round(s * 100), l: Math.round(l * 100) };
};

// Oxocarbon has no orange or yellow, so rose stands in for orange and purple
// for yellow, which matches the terminal ports' ANSI yellow.
const namedColours = {
  red: accent.pink,
  orange: accent.rose,
  yellow: accent.purple,
  green: accent.green,
  cyan: accent.teal,
  blue: accent.blue,
  purple: accent.purple,
  pink: accent.rose,
};

// The bars move from blue through purple to rose for the main levels, and
// the minor levels share a muted steel so that they recede.
const headingBars = [accent.blue, accent.purple, accent.rose, accent.steel, accent.steel, accent.steel];

export const folderColours = [accent.pink, accent.rose, accent.purple, accent.blue, accent.sky, accent.teal, accent.green, accent.ice];

const accentHsl = hsl(accent.blue);

export const variables = {
  '--accent-h': String(accentHsl.h),
  '--accent-s': `${accentHsl.s}%`,
  '--accent-l': `${accentHsl.l}%`,

  '--color-base-00': grey.bg,
  '--color-base-05': grey.bgLine,
  '--color-base-10': grey.bgLine,
  '--color-base-20': grey.bgFloat,
  '--color-base-25': grey.bgFloat,
  '--color-base-30': grey.guide,
  '--color-base-35': grey.bgSelection,
  '--color-base-40': grey.lineNr,
  '--color-base-50': grey.fgSubtle,
  '--color-base-60': grey.fgSubtle,
  '--color-base-70': grey.fgMuted,
  '--color-base-100': grey.fg,
  ...Object.fromEntries(
    Object.entries(namedColours).flatMap(([name, hex]) => [
      [`--color-${name}`, hex],
      [`--color-${name}-rgb`, rgb(hex)],
    ]),
  ),

  '--background-primary': grey.bg,
  '--background-primary-alt': grey.bgLine,
  '--background-secondary': grey.bg,
  '--background-secondary-alt': grey.bgFloat,
  '--background-modifier-hover': grey.bgFloat,
  '--background-modifier-active-hover': grey.bgSelection,
  '--background-modifier-border': grey.guide,
  '--background-modifier-border-hover': grey.lineNr,
  '--background-modifier-border-focus': grey.fgSubtle,
  '--background-modifier-form-field': grey.bgLine,
  '--divider-color': grey.guide,
  '--titlebar-background': grey.bg,
  '--titlebar-background-focused': grey.bg,
  '--tab-container-background': grey.bg,
  '--ribbon-background': grey.bg,
  '--ribbon-background-collapsed': grey.bg,
  '--status-bar-background': grey.bg,
  '--scrollbar-thumb-bg': grey.guide,
  '--scrollbar-active-thumb-bg': grey.lineNr,

  '--text-normal': grey.fg,
  '--text-muted': grey.fgMuted,
  '--text-faint': grey.fgSubtle,
  '--text-on-accent': grey.bg,
  '--text-selection': grey.bgSelection,
  '--text-highlight-bg': alpha(accent.purple, 0.25),
  '--link-color': syntax.link,
  '--link-color-hover': accent.ice,
  '--link-external-color': syntax.link,
  '--link-external-color-hover': accent.ice,
  '--list-marker-color': grey.fgSubtle,

  '--nav-item-background-hover': grey.bgFloat,
  '--nav-item-background-active': grey.bgSelection,
  '--nav-item-color-active': grey.fg,
  '--nav-indentation-guide-color': grey.guide,

  '--code-background': grey.bgLine,
  '--code-normal': grey.fg,
  '--code-comment': syntax.comment,
  '--code-function': syntax.function,
  '--code-important': syntax.invalid,
  '--code-keyword': syntax.keyword,
  '--code-operator': syntax.operator,
  '--code-property': syntax.property,
  '--code-punctuation': syntax.punctuation,
  '--code-string': syntax.string,
  '--code-tag': syntax.tag,
  '--code-value': syntax.number,

  '--bold-color': syntax.bold,
  '--italic-color': accent.purple,
  '--inline-title-color': accent.blueLight,

  ...Object.fromEntries(headingBars.map((hex, i) => [`--oxg-h${i + 1}-bar`, hex])),
};
