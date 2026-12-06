import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ecarts } from '../build/build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = (p) => path.join(ROOT, 'dist', p);
const esm = await import('../dist/index.js');
const cjs = createRequire(import.meta.url)(dist('index.cjs'));

test('les trois sorties JS exposent les mêmes tokens', async () => {
  const sandbox = {};
  vm.runInNewContext(await readFile(dist('charte.iife.js'), 'utf8'), sandbox);
  assert.deepEqual(cjs.flat, esm.flat);
  assert.deepEqual({ ...sandbox.CharteSyndic.flat }, { ...esm.flat });
  assert.equal(esm.default.get('color.primary.default'), '#E7591C');
  assert.equal(esm.tokens.color.primary.default, '#E7591C');
});

test('aucun alias non résolu', () => {
  for (const [p, v] of Object.entries(esm.flat)) assert.ok(!String(v).includes('{'), p);
});

test('noms et références CSS', () => {
  assert.equal(esm.cssVarName('color.text.default'), '--charte-color-text');
  assert.equal(esm.cssVar('color.link.default'), 'var(--charte-color-link, #1F4FB0)');
  assert.throws(() => esm.get('color.inexistant'));
});

test('toutes les variables de tokens.css sont définies une seule fois', async () => {
  const css = await readFile(dist('css/tokens.css'), 'utf8');
  const names = [...css.matchAll(/^\s+(--charte-[\w-]+):/gm)].map((m) => m[1]);
  assert.equal(names.length, Object.keys(esm.flat).length);
  assert.equal(new Set(names).size, names.length);
  for (const [, ref] of css.matchAll(/var\((--charte-[\w-]+)\)/g)) assert.ok(names.includes(ref), ref);
});

test('contrastes WCAG AA sur fond blanc', () => {
  const bg = esm.get('color.background.default');
  const texte = ['color.text.default', 'color.text.muted', 'color.link.default', 'color.link.hover', 'color.primary.strong',
    'color.success.text', 'color.warning.text', 'color.danger.text', 'color.info.text'];
  for (const p of texte) assert.ok(esm.contrast(esm.get(p), bg) >= 4.5, `${p} : ${esm.contrast(esm.get(p), bg).toFixed(2)}`);
  // Blanc sur orange : grand texte ou gras sur primary (3:1), toute taille sur primary.strong (4.5:1).
  assert.ok(esm.contrast(esm.get('color.text.on-primary'), esm.get('color.primary.default')) >= 3);
  assert.ok(esm.contrast(esm.get('color.text.on-primary'), esm.get('color.primary.strong')) >= 4.5);
  assert.ok(esm.contrast(esm.get('color.text.inverse'), esm.get('color.background.inverse')) >= 4.5);
  // Menus : texte lisible, trait de la rubrique en cours visible (élément graphique, 3:1).
  assert.ok(esm.contrast(esm.get('color.nav.text'), bg) >= 4.5);
  assert.ok(esm.contrast(esm.get('color.nav.active'), bg) >= 3);
  // Liens typés : icône orange (élément graphique), précision grise lisible.
  assert.ok(esm.contrast(esm.get('color.link.icon'), bg) >= 3);
  assert.ok(esm.contrast(esm.get('color.link.meta'), bg) >= 4.5);
  // Boutons : le principal est sur l'orange officiel (choix de la section, comme cfdt.fr) : 3:1 au
  // repos (AA pour du texte gras ou grand), 4,5:1 au survol ; contour du secondaire visible au survol.
  assert.ok(esm.contrast(esm.get('color.button.primary.text'), esm.get('color.button.primary.background')) >= 3);
  assert.ok(esm.contrast(esm.get('color.button.primary.text'), esm.get('color.button.primary.hover')) >= 4.5);
  for (const fond of ['color.button.secondary.background', 'color.button.secondary.hover'])
    assert.ok(esm.contrast(esm.get('color.button.secondary.text'), esm.get(fond)) >= 4.5, fond);
  assert.ok(esm.contrast(esm.get('color.button.secondary.border-hover'), bg) >= 3);
  // Cartes : texte lisible sur chaque aplat.
  for (const v of ['', '.peche', '.orange', '.indigo', '.bordeaux', '.petrole'])
    assert.ok(esm.contrast(esm.get(`color.card${v}.text`), esm.get(`color.card${v}.background`)) >= 4.5, `carte${v}`);
  // Encadré important : texte courant sur fond pêche.
  assert.ok(esm.contrast(esm.get('color.text.default'), esm.get('color.primary.subtle')) >= 4.5);
});

test('orange officiel CFDT et composants', async () => {
  assert.equal(esm.get('color.brand.orange'), '#E7591C');
  assert.equal(esm.get('color.brand.logo'), esm.get('color.brand.orange'));
  assert.equal(esm.get('radius.button'), '999px');
  assert.equal(esm.get('radius.card'), '0');
  assert.equal(esm.get('shadow.card-hover'), esm.get('shadow.popover'));
  const css = await readFile(dist('css/composants.css'), 'utf8');
  const tokensCss = await readFile(dist('css/tokens.css'), 'utf8');
  for (const [, ref] of css.matchAll(/var\((--charte-[\w-]+)\)/g))
    if (!/^--charte-(carte|lien)-/.test(ref)) assert.ok(tokensCss.includes(`${ref}:`), ref);
});

test('la couche interactifs reproduit exactement les valeurs actuelles du site', () => {
  const interactifs = ecarts().find((e) => e.key === 'interactifs');
  assert.deepEqual(interactifs.rows.filter((r) => r.changed).map((r) => r.name), []);
});

test('la couche simulateur garde l\'orange foncé et les couleurs d\'état', () => {
  const sim = ecarts().find((e) => e.key === 'simulateur');
  const inchangees = ['--color-primary-dark', '--color-success',
    '--color-warning', '--color-danger', '--border-radius', '--modal-shadow', '--transition-fast'];
  for (const n of inchangees) assert.equal(sim.rows.find((r) => r.name === n).changed, false, n);
});

test('thème Office : couleurs opaques et XML complet', async () => {
  const theme = JSON.parse(await readFile(dist('office/theme.json'), 'utf8'));
  assert.equal(theme.scheme.accent1, 'E7591C');
  assert.equal(theme.colors['color.primary.tint'].length, 6);
  assert.deepEqual(theme.rgb['color.brand.orange'], [231, 89, 28]);
  assert.equal(theme.fonts.body.office, 'Arial');
  assert.equal(theme.fontSizePt.md, 12);
  const xml = await readFile(dist('office/theme.xml'), 'utf8');
  for (const tag of ['dk1', 'lt1', 'dk2', 'lt2', 'accent1', 'accent2', 'accent3', 'accent4', 'accent5', 'accent6', 'hlink', 'folHlink']) {
    assert.match(xml, new RegExp(`<a:${tag}><a:srgbClr val="[0-9A-F]{6}"/></a:${tag}>`), tag);
  }
  // Balises équilibrées (contrôle de forme sommaire, sans analyseur XML).
  const ouvertes = [...xml.matchAll(/<a:(\w+)[^>]*?(?<!\/)>/g)].length;
  const fermees = [...xml.matchAll(/<\/a:\w+>/g)].length;
  assert.equal(ouvertes, fermees);
});

test('conversions de couleur', () => {
  assert.deepEqual(esm.toRgb('#E15C120F'), [253, 245, 241]);
  assert.equal(esm.toOfficeHex('#14171C'), '14171C');
  assert.deepEqual(esm.parseColor('rgba(0, 0, 0, 0.5)'), [0, 0, 0, 0.5]);
});
