// Lecture des tokens (format W3C Design Tokens, DTCG) et résolution des alias « {chemin.du.token} ».

import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { parseColor } from '../src/helpers.mjs';

const REF = /^\{([^{}]+)\}$/;

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function merge(target, source, where) {
  for (const [k, v] of Object.entries(source)) {
    if (k in target) {
      if (k === '$type' && target[k] === v) continue;
      if (k === '$description') continue;
      if (isPlainObject(target[k]) && isPlainObject(v) && !('$value' in v) && !('$value' in target[k])) {
        merge(target[k], v, `${where}.${k}`);
        continue;
      }
      throw new Error(`Token défini deux fois : ${`${where}.${k}`.replace(/^\./, '')}`);
    }
    target[k] = v;
  }
  return target;
}

export async function readTree(dir) {
  const files = (await readdir(dir)).filter((f) => f.endsWith('.json')).sort();
  const tree = {};
  for (const f of files) merge(tree, JSON.parse(await readFile(path.join(dir, f), 'utf8')), '');
  return tree;
}

/** Aplatit l'arbre : [{ path, type, raw, description, extensions }], dans l'ordre des fichiers. */
export function collect(tree) {
  const out = [];
  (function walk(node, trail, inheritedType) {
    const type = node.$type ?? inheritedType;
    if ('$value' in node) {
      if (!type) throw new Error(`Type manquant pour ${trail.join('.')}`);
      out.push({
        path: trail.join('.'),
        type,
        raw: node.$value,
        description: node.$description,
        extensions: node.$extensions,
      });
      return;
    }
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$')) continue;
      if (!isPlainObject(v)) throw new Error(`Valeur inattendue en ${[...trail, k].join('.')}`);
      walk(v, [...trail, k], type);
    }
  })(tree, [], undefined);
  return out;
}

/** Résout les alias. Chaque token reçoit `value` (valeur finale) et `aliasOf` (cible directe éventuelle). */
export function resolve(list) {
  const byPath = new Map(list.map((t) => [t.path, t]));
  const resolving = new Set();

  function resolveValue(v, from) {
    if (typeof v === 'string') {
      const m = REF.exec(v);
      if (!m) return v;
      return resolveToken(m[1], from).value;
    }
    if (Array.isArray(v)) return v.map((x) => resolveValue(x, from));
    if (isPlainObject(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolveValue(x, from)]));
    return v;
  }

  function resolveToken(p, from) {
    const t = byPath.get(p);
    if (!t) throw new Error(`Alias introuvable : {${p}}${from ? ` (dans ${from})` : ''}`);
    if ('value' in t) return t;
    if (resolving.has(p)) throw new Error(`Alias circulaire autour de ${p}`);
    resolving.add(p);
    const m = typeof t.raw === 'string' ? REF.exec(t.raw) : null;
    if (m) {
      const target = resolveToken(m[1], p);
      if (target.type !== t.type) throw new Error(`${p} (${t.type}) pointe vers ${target.path} (${target.type})`);
      t.aliasOf = target.path;
    }
    t.value = resolveValue(t.raw, p);
    resolving.delete(p);
    return t;
  }

  for (const t of list) resolveToken(t.path);
  for (const t of list) validate(t);
  return list;
}

function validate(t) {
  const fail = (msg) => {
    throw new Error(`${t.path} : ${msg}`);
  };
  switch (t.type) {
    case 'color':
      if (!/^#([0-9A-F]{6}|[0-9A-F]{8})$/.test(t.value)) fail(`couleur attendue en #RRGGBB(AA) majuscules, reçu ${t.value}`);
      break;
    case 'dimension':
    case 'duration':
      if (!isPlainObject(t.value) || typeof t.value.value !== 'number' || typeof t.value.unit !== 'string') fail('{ value, unit } attendu');
      break;
    case 'fontFamily':
      if (!Array.isArray(t.value) && typeof t.value !== 'string') fail('liste de polices attendue');
      break;
    case 'fontWeight':
    case 'number':
      if (typeof t.value !== 'number') fail('nombre attendu');
      break;
    case 'cubicBezier':
      if (!Array.isArray(t.value) || t.value.length !== 4) fail('4 nombres attendus');
      break;
    case 'shadow':
      for (const s of [].concat(t.value)) parseColor(s.color);
      break;
    default:
      fail(`type non pris en charge : ${t.type}`);
  }
}

export async function loadTokens(dir) {
  return resolve(collect(await readTree(dir)));
}
