import fs from 'node:fs';
import path from 'node:path';

const LOCALES_DIR = path.resolve(process.cwd(), 'src/i18n/locales');
const BASE_LOCALE = 'en';

function flatten(obj, prefix = '') {
  const out = {};
  if (Array.isArray(obj)) {
    out[`${prefix}.__len`] = obj.length;
    obj.forEach((item, idx) => {
      Object.assign(out, flatten(item, `${prefix}[${idx}]`));
    });
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, val] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${key}` : key;
      Object.assign(out, flatten(val, next));
    }
    return out;
  }
  out[prefix] = obj;
  return out;
}

function extractPlaceholders(str) {
  if (typeof str !== 'string') return [];
  const matches = str.match(/\{[a-zA-Z0-9_]+\}/g) || [];
  return [...new Set(matches)].sort();
}

const files = fs.readdirSync(LOCALES_DIR).filter((f) => f.endsWith('.json'));
const basePath = path.join(LOCALES_DIR, `${BASE_LOCALE}.json`);
if (!fs.existsSync(basePath)) {
  console.error(`Missing base locale file: ${basePath}`);
  process.exit(1);
}

const baseJson = JSON.parse(fs.readFileSync(basePath, 'utf8'));
const baseFlat = flatten(baseJson);
const baseKeys = Object.keys(baseFlat);

let hasError = false;

for (const file of files) {
  const locale = path.basename(file, '.json');
  const fullPath = path.join(LOCALES_DIR, file);
  const json = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  const flat = flatten(json);
  const keys = Object.keys(flat);

  const missing = baseKeys.filter((k) => !(k in flat));
  const extra = keys.filter((k) => !(k in baseFlat));
  const empty = keys.filter((k) => typeof flat[k] === 'string' && flat[k].trim() === '');

  const placeholderMismatches = [];
  for (const k of baseKeys) {
    if (k in flat && typeof baseFlat[k] === 'string' && typeof flat[k] === 'string') {
      const expected = extractPlaceholders(baseFlat[k]);
      const actual = extractPlaceholders(flat[k]);
      if (JSON.stringify(expected) !== JSON.stringify(actual)) {
        placeholderMismatches.push(`${k}: expected ${expected.join(',')} got ${actual.join(',')}`);
      }
    }
  }

  if (missing.length || extra.length || empty.length || placeholderMismatches.length) {
    hasError = true;
    console.error(`[i18n FAIL] ${locale}.json`);
    if (missing.length) console.error('  Missing keys:', missing);
    if (extra.length) console.error('  Extra keys:', extra);
    if (empty.length) console.error('  Empty values:', empty);
    if (placeholderMismatches.length) console.error('  Placeholder mismatches:', placeholderMismatches);
  } else {
    console.log(`[i18n OK] ${locale}.json (${keys.length} leaf keys)`);
  }
}

if (hasError) {
  process.exit(1);
}
console.log(`All ${files.length} locale files passed parity checks.`);
