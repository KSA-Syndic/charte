// Fonctions livrées telles quelles dans dist/index.js, index.cjs et charte.iife.js,
// et utilisées par le build. Pas d'import ici : le fichier est recopié dans chaque sortie.

export const CSS_PREFIX = '--charte-';

/** 'color.text.default' -> '--charte-color-text' (le dernier segment « default » est omis). */
export function cssVarName(path) {
  const parts = String(path).split('.');
  if (parts.length > 1 && parts[parts.length - 1] === 'default') parts.pop();
  return CSS_PREFIX + parts.join('-');
}

/** '#RRGGBB', '#RRGGBBAA', 'rgb(...)' ou 'rgba(...)' -> [r, g, b, a] (a entre 0 et 1). */
export function parseColor(value) {
  const s = String(value).trim();
  let m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(s);
  if (m) {
    const n = parseInt(m[1], 16);
    const a = m[2] === undefined ? 1 : parseInt(m[2], 16) / 255;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
  }
  m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/i.exec(s);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
  throw new Error('Couleur non reconnue : ' + value);
}

/** Couleur -> [r, g, b] opaque, composée sur un fond (blanc par défaut). Pour jsPDF, pptxgenjs… */
export function toRgb(value, background) {
  const [r, g, b, a] = parseColor(value);
  const [br, bg, bb] = background ? parseColor(background) : [255, 255, 255];
  const mix = (c, f) => Math.round(c * a + f * (1 - a));
  return [mix(r, br), mix(g, bg), mix(b, bb)];
}

/** Couleur -> 'RRGGBB' sans dièse, opaque (format des thèmes Office, pptxgenjs, docx). */
export function toOfficeHex(value, background) {
  return toRgb(value, background)
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

/** Luminance relative WCAG 2. */
export function luminance(value) {
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const [r, g, b] = toRgb(value);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Rapport de contraste WCAG 2 entre deux couleurs (1 à 21). */
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
