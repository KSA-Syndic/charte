// Génère dist/ (et docs/ecarts.md) à partir de tokens/*.json. Lancer : npm run build
// Aucune dépendance : Node 18+ suffit.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTokens } from './tokens.mjs';
import { COMPAT } from './compat.mjs';
import { cssVarName, parseColor, toOfficeHex, toRgb } from '../src/helpers.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const pkg = JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8'));
const NAME = 'Charte KSA Syndic';
const GLOBAL = 'CharteSyndic';
const banner = (what) => `${pkg.name} ${pkg.version} : ${what}. Fichier généré par build/build.mjs, ne pas modifier.`;

// ---------- Valeurs CSS ----------

const GENERIC_FONTS = new Set([
  'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-serif', 'ui-sans-serif',
  'ui-monospace', 'ui-rounded', 'emoji', 'math', '-apple-system', 'BlinkMacSystemFont',
]);

const round = (n, d = 3) => Number(n.toFixed(d));

function cssColor(hex) {
  const [r, g, b, a] = parseColor(hex);
  return a === 1 ? hex : `rgba(${r}, ${g}, ${b}, ${round(a, 2)})`;
}
const dim = (d) => (d.value === 0 ? '0' : `${round(d.value, 4)}${d.unit}`);

function cssValue(type, v) {
  switch (type) {
    case 'color':
      return cssColor(v);
    case 'dimension':
    case 'duration':
      return dim(v);
    case 'fontFamily':
      return [].concat(v).map((f) => (GENERIC_FONTS.has(f) ? f : `"${f}"`)).join(', ');
    case 'fontWeight':
    case 'number':
      return v;
    case 'cubicBezier':
      return `cubic-bezier(${v.join(', ')})`;
    case 'shadow':
      return []
        .concat(v)
        .map((s) => `${s.inset ? 'inset ' : ''}${dim(s.offsetX)} ${dim(s.offsetY)} ${dim(s.blur)}${s.spread?.value ? ` ${dim(s.spread)}` : ''} ${cssColor(s.color)}`)
        .join(', ');
    default:
      throw new Error(`type ${type}`);
  }
}

const tokens = await loadTokens(path.join(ROOT, 'tokens'));
const byPath = new Map(tokens.map((t) => [t.path, t]));
for (const t of tokens) {
  t.css = cssValue(t.type, t.value);
  t.cssVar = cssVarName(t.path);
}
{
  const seen = new Map();
  for (const t of tokens) {
    if (seen.has(t.cssVar)) throw new Error(`Variable CSS en double ${t.cssVar} : ${seen.get(t.cssVar)} et ${t.path}`);
    seen.set(t.cssVar, t.path);
  }
}

const flat = Object.fromEntries(tokens.map((t) => [t.path, t.css]));
function nest(entries) {
  const root = {};
  for (const [p, v] of entries) {
    const parts = p.split('.');
    let node = root;
    for (const k of parts.slice(0, -1)) node = node[k] ??= {};
    node[parts.at(-1)] = v;
  }
  return root;
}
const nested = nest(Object.entries(flat));
const tokenOf = (p) => {
  const t = byPath.get(p);
  if (!t) throw new Error(`Token inconnu : ${p}`);
  return t;
};
const colorsOf = (prefix) => tokens.filter((t) => t.type === 'color' && t.path.startsWith(prefix));

// ---------- Bureautique (pptx, docx, xlsx, PDF) ----------

const fontToken = (k) => tokenOf(`font.family.${k}`);
const fontsOffice = Object.fromEntries(
  ['heading', 'body', 'mono'].map((k) => {
    const t = fontToken(k);
    return [k, { family: [].concat(t.value)[0], office: t.extensions?.['syndic.office'] ?? 'Calibri', stack: t.css }];
  }),
);
const scheme = {
  dk1: 'color.text.default',
  lt1: 'color.background.default',
  dk2: 'color.neutral.800',
  lt2: 'color.background.subtle',
  accent1: 'color.chart.1',
  accent2: 'color.chart.2',
  accent3: 'color.chart.3',
  accent4: 'color.chart.4',
  accent5: 'color.chart.5',
  accent6: 'color.chart.6',
  hlink: 'color.link.default',
  folHlink: 'color.link.default',
};
const office = {
  name: NAME,
  version: pkg.version,
  scheme: Object.fromEntries(Object.entries(scheme).map(([k, p]) => [k, toOfficeHex(tokenOf(p).value)])),
  colors: Object.fromEntries(colorsOf('color.').map((t) => [t.path, toOfficeHex(t.value)])),
  rgb: Object.fromEntries(colorsOf('color.').map((t) => [t.path, toRgb(t.value)])),
  chart: colorsOf('color.chart.').map((t) => toOfficeHex(t.value)),
  fonts: fontsOffice,
  fontSizePt: Object.fromEntries(
    tokens.filter((t) => t.path.startsWith('font.size.')).map((t) => [t.path.split('.').pop(), round(t.value.value * (t.value.unit === 'rem' ? 12 : 0.75), 2)]),
  ),
};

function themeXml() {
  const clr = Object.entries(office.scheme).map(([k, v]) => `      <a:${k}><a:srgbClr val="${v}"/></a:${k}>`).join('\n');
  const font = (tag, f) => `      <a:${tag}><a:latin typeface="${f}"/><a:ea typeface=""/><a:cs typeface=""/></a:${tag}>`;
  const ln = (w) => `        <a:ln w="${w}" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/><a:miter lim="800000"/></a:ln>`;
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<!-- ${banner('thème Office (DrawingML), à placer en ppt/theme/theme1.xml ou word/theme/theme1.xml')} -->
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="${NAME}">
  <a:themeElements>
    <a:clrScheme name="${NAME}">
${clr}
    </a:clrScheme>
    <a:fontScheme name="${NAME}">
${font('majorFont', office.fonts.heading.office)}
${font('minorFont', office.fonts.body.office)}
    </a:fontScheme>
    <a:fmtScheme name="${NAME}">
      <a:fillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"><a:tint val="50000"/></a:schemeClr></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"><a:shade val="80000"/></a:schemeClr></a:solidFill>
      </a:fillStyleLst>
      <a:lnStyleLst>
${ln(6350)}
${ln(12700)}
${ln(19050)}
      </a:lnStyleLst>
      <a:effectStyleLst>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
      </a:effectStyleLst>
      <a:bgFillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"><a:tint val="95000"/></a:schemeClr></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"><a:shade val="90000"/></a:schemeClr></a:solidFill>
      </a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
  <a:objectDefaults/>
  <a:extraClrSchemeLst/>
</a:theme>
`;
}

// ---------- CSS ----------

function tokensCss() {
  const lines = tokens.map((t) => {
    const value = t.aliasOf ? `var(${byPath.get(t.aliasOf).cssVar})` : t.css;
    return `  ${t.cssVar}: ${value};`;
  });
  return `/* ${banner('variables CSS de la charte')} */\n:root {\n${lines.join('\n')}\n}\n`;
}

const FONT_FACES = [
  ['Inter', 'inter.woff2', '100 900'],
  ['Inter Tight', 'inter-tight.woff2', '100 900'],
  ['IBM Plex Mono', 'ibm-plex-mono-500.woff2', '500'],
  ['IBM Plex Mono', 'ibm-plex-mono-600.woff2', '600'],
];
function fontsCss() {
  const faces = FONT_FACES.map(
    ([family, file, weight]) =>
      `@font-face { font-family: "${family}"; src: url("../../fonts/${file}") format("woff2"); font-weight: ${weight}; font-style: normal; font-display: swap; }`,
  );
  return `/* ${banner('polices auto-hébergées, licence OFL (fonts/OFL.txt)')} */\n${faces.join('\n')}\n`;
}

/** Remplace « {chemin} » par var(--charte-…, valeur) ; un chemin seul devient une seule référence. */
function compatValue(spec) {
  const ref = (p) => {
    const t = tokenOf(p);
    return `var(${t.cssVar}, ${t.css})`;
  };
  return spec.includes('{') ? spec.replace(/\{([^{}]+)\}/g, (_, p) => ref(p)) : ref(spec);
}
const literal = (spec) => (spec.includes('{') ? spec.replace(/\{([^{}]+)\}/g, (_, p) => tokenOf(p).css) : tokenOf(spec).css);

function compatCss(key) {
  const c = COMPAT[key];
  const lines = c.vars.map(([name, spec]) => `  ${name}: ${compatValue(spec)};`);
  return `/* ${banner(`compatibilité ${c.title}`)}\n   Garde les noms de variables de l'app (${c.source}) et les fait pointer vers la charte.\n   À charger après les styles de l'app. Écarts avec les valeurs d'avant : docs/ecarts.md */\n:root {\n${lines.join('\n')}\n}\n`;
}

// ---------- Écarts (docs/ecarts.md) ----------

const NAMED = { white: '#FFFFFF', black: '#000000' };
function canonical(v) {
  let s = String(v).trim();
  if (NAMED[s.toLowerCase()]) s = NAMED[s.toLowerCase()];
  const colorRe = /#[0-9a-f]{8}\b|#[0-9a-f]{6}\b|rgba?\([^)]*\)/gi;
  s = s.replace(colorRe, (c) => {
    const [r, g, b, a] = parseColor(c);
    return `rgba(${r},${g},${b},${round(a, 2)})`;
  });
  return s
    .replace(/["']/g, '')
    .replace(/\b(\d*\.?\d+)s\b/g, (_, n) => `${round(Number(n) * 1000)}ms`)
    .replace(/\bease\b/g, 'cubic-bezier(0.25, 0.1, 0.25, 1)')
    .replace(/(^|[\s(,])0px\b/g, '$10')
    .replace(/\s*,\s*/g, ',')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}
export function ecarts() {
  return Object.entries(COMPAT).map(([key, c]) => ({
    key,
    title: c.title,
    rows: c.vars.map(([name, spec, was]) => {
      const now = literal(spec);
      return { name, spec, was, now, changed: was === null ? null : canonical(was) !== canonical(now) };
    }),
  }));
}
function ecartsMd() {
  const out = [
    '# Écarts entre les apps et la charte',
    '',
    `Généré par \`npm run build\` (version ${pkg.version}). Pour chaque couche de compatibilité, la valeur que l'app`,
    'utilisait avant et celle que la charte lui donne. « nouvelle » : variable utilisée par l\'app mais jamais définie.',
    '',
  ];
  for (const e of ecarts()) {
    const changed = e.rows.filter((r) => r.changed).length;
    out.push(`## ${e.title}`, '', `Fichier : \`dist/css/compat/${e.key}.css\`. ${changed} valeur(s) modifiée(s) sur ${e.rows.length}.`, '');
    out.push('| Variable | Token | Avant | Charte | |', '|---|---|---|---|---|');
    for (const r of e.rows) {
      const flag = r.changed === null ? 'nouvelle' : r.changed ? 'modifiée' : 'identique';
      out.push(`| \`${r.name}\` | \`${r.spec}\` | ${r.was === null ? '' : `\`${r.was}\``} | \`${literal(r.spec)}\` | ${flag} |`);
    }
    out.push('');
  }
  return out.join('\n');
}

// ---------- SCSS ----------

function scss() {
  const name = (t) => t.cssVar.replace(/^--/, '$');
  const vars = tokens.map((t) => `${name(t)}: ${t.css} !default;`);
  const map = tokens.map((t) => `  "${t.path}": ${name(t)},`);
  return `// ${banner('variables SCSS')}\n${vars.join('\n')}\n\n$charte-tokens: (\n${map.join('\n')}\n);\n`;
}

// ---------- JS ----------

const helpersSrc = (await readFile(path.join(ROOT, 'src/helpers.mjs'), 'utf8'))
  .replace(/^\/\/.*\n/gm, '')
  .trim();
const helperNames = [...helpersSrc.matchAll(/^export (?:const|function) (\w+)/gm)].map((m) => m[1]);
const dataSrc = () =>
  [
    `const version = ${JSON.stringify(pkg.version)};`,
    `const flat = Object.freeze(${JSON.stringify(flat, null, 2)});`,
    `const tokens = ${JSON.stringify(nested, null, 2)};`,
    `const office = ${JSON.stringify(office, null, 2)};`,
    `const chart = Object.freeze(Object.keys(flat).filter((k) => k.startsWith('color.chart.')).map((k) => flat[k]));`,
    `/** Valeur d'un token par son chemin ('color.primary.default'). */`,
    `function get(path) {`,
    `  if (!(path in flat)) throw new Error('Token inconnu : ' + path);`,
    `  return flat[path];`,
    `}`,
    `/** 'var(--charte-…, valeur)' pour un style en ligne, Vue, React… */`,
    `function cssVar(path, withFallback = true) {`,
    `  return withFallback ? 'var(' + cssVarName(path) + ', ' + get(path) + ')' : 'var(' + cssVarName(path) + ')';`,
    `}`,
  ].join('\n');
const API = ['version', 'tokens', 'flat', 'office', 'chart', 'get', 'cssVar', ...helperNames];

function esm() {
  return `// ${banner('module ES')}\n${helpersSrc}\n\n${dataSrc()}\n\nexport { version, tokens, flat, office, chart, get, cssVar };\nexport default { ${API.join(', ')} };\n`;
}
function cjs() {
  return `// ${banner('CommonJS')}\n'use strict';\n${helpersSrc.replace(/^export /gm, '')}\n\n${dataSrc()}\n\nmodule.exports = { ${API.join(', ')} };\nmodule.exports.default = module.exports;\n`;
}
function iife() {
  return `/* ${banner(`script pour <script src>, expose window.${GLOBAL}`)} */\n(function (root) {\n'use strict';\n${helpersSrc.replace(/^export /gm, '')}\n\n${dataSrc()}\n\nroot.${GLOBAL} = Object.freeze({ ${API.join(', ')} });\n})(typeof globalThis !== 'undefined' ? globalThis : this);\n`;
}

function dts() {
  const typeOf = (v, indent) => {
    if (typeof v !== 'object') return JSON.stringify(v);
    const pad = '  '.repeat(indent + 1);
    const body = Object.entries(v)
      .map(([k, x]) => `${pad}readonly ${/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${typeOf(x, indent + 1)};`)
      .join('\n');
    return `{\n${body}\n${'  '.repeat(indent)}}`;
  };
  const paths = Object.keys(flat).map((p) => `  | ${JSON.stringify(p)}`).join('\n');
  return `// ${banner('types TypeScript')}
export type TokenPath =
${paths};
export type Rgb = [number, number, number];
export interface OfficeFont { family: string; office: string; stack: string }
export interface OfficeTheme {
  name: string;
  version: string;
  /** Couleurs du thème Office (dk1, lt1, accent1…), en RRGGBB sans dièse. */
  scheme: Record<'dk1' | 'lt1' | 'dk2' | 'lt2' | 'accent1' | 'accent2' | 'accent3' | 'accent4' | 'accent5' | 'accent6' | 'hlink' | 'folHlink', string>;
  /** Toutes les couleurs, en RRGGBB opaque (transparence composée sur blanc). */
  colors: Record<string, string>;
  /** Toutes les couleurs, en [r, g, b] (jsPDF : doc.setTextColor(...rgb)). */
  rgb: Record<string, Rgb>;
  chart: string[];
  fonts: Record<'heading' | 'body' | 'mono', OfficeFont>;
  fontSizePt: Record<string, number>;
}
export declare const version: string;
export declare const tokens: ${typeOf(nested, 0)};
export declare const flat: Readonly<Record<TokenPath, string | number>>;
export declare const office: OfficeTheme;
/** Couleurs des séries de graphiques, dans l'ordre. */
export declare const chart: readonly string[];
export declare const CSS_PREFIX: string;
export declare function get(path: TokenPath): string | number;
export declare function cssVarName(path: TokenPath | string): string;
export declare function cssVar(path: TokenPath, withFallback?: boolean): string;
export declare function parseColor(value: string): [number, number, number, number];
export declare function toRgb(value: string, background?: string): Rgb;
export declare function toOfficeHex(value: string, background?: string): string;
export declare function luminance(value: string): number;
export declare function contrast(a: string, b: string): number;
declare const _default: {
  version: typeof version; tokens: typeof tokens; flat: typeof flat; office: typeof office; chart: typeof chart;
  get: typeof get; cssVar: typeof cssVar; cssVarName: typeof cssVarName; CSS_PREFIX: string; parseColor: typeof parseColor;
  toRgb: typeof toRgb; toOfficeHex: typeof toOfficeHex; luminance: typeof luminance; contrast: typeof contrast;
};
export default _default;
`;
}

// ---------- JSON ----------

function jsonDtcg() {
  return nest(
    tokens.map((t) => [
      t.path,
      {
        $type: t.type,
        $value: t.css,
        ...(t.description ? { $description: t.description } : {}),
        $extensions: { 'syndic.css': t.cssVar, ...(t.aliasOf ? { 'syndic.alias': t.aliasOf } : {}), ...(t.extensions ?? {}) },
      },
    ]),
  );
}

// ---------- Écriture ----------

export async function build() {
  await rm(DIST, { recursive: true, force: true });
  const files = {
    'css/tokens.css': tokensCss(),
    'css/fonts.css': fontsCss(),
    'css/charte.css': `${fontsCss()}\n${tokensCss()}`,
    'css/base.css': `/* ${banner('styles de base facultatifs (police, couleurs, liens, focus)')} */\n${await readFile(path.join(ROOT, 'src/base.css'), 'utf8')}`,
    'css/composants.css': `/* ${banner('composants communs (boutons, encadrés, cartes)')} */
${await readFile(path.join(ROOT, 'src/composants.css'), 'utf8')}`,
    ...Object.fromEntries(Object.keys(COMPAT).map((k) => [`css/compat/${k}.css`, compatCss(k)])),
    'scss/_tokens.scss': scss(),
    'index.js': esm(),
    'index.cjs': cjs(),
    'index.d.ts': dts(),
    'charte.iife.js': iife(),
    'json/tokens.json': JSON.stringify(jsonDtcg(), null, 2) + '\n',
    'json/tokens.flat.json': JSON.stringify(flat, null, 2) + '\n',
    'office/theme.json': JSON.stringify(office, null, 2) + '\n',
    'office/theme.xml': themeXml(),
  };
  for (const [rel, content] of Object.entries(files)) {
    const file = path.join(DIST, rel);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, content.replace(/\r\n/g, '\n'));
  }
  await writeFile(path.join(ROOT, 'docs/ecarts.md'), ecartsMd());
  return Object.keys(files);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const written = await build();
  console.log(`${pkg.name} ${pkg.version} : ${tokens.length} tokens, ${written.length} fichiers dans dist/`);
}
