// Checks every translation against its English source and prints how much of each language is done.
//
//   node scripts/check.mjs            all files
//   node scripts/check.mjs app de     one file
//
// app/*.json are flat (key -> text). web/*.json are nested like web/en.json. A translation may leave
// keys out (they show in English) but may not add keys English doesn't have, except the extra
// plural forms its language needs in app files (`base.few`, `base.many`, ... next to English's
// `base.one` and `base.other`). Every text keeps the English {placeholders}; a plural form may leave
// out {n}.

import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LANGUAGES = ["de", "es", "fr", "it", "ja", "ko", "pl", "pt-BR", "ru", "zh-CN"];
const CATEGORIES = ["zero", "one", "two", "few", "many", "other"];
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const [onlyProject, onlyLang] = process.argv.slice(2);

const errors = [];
const rows = [];

function read(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    errors.push(`${path.slice(root.length + 1)}: ${e.message}`);
    return null;
  }
}

/** Nested objects to dotted keys. Anything but strings and objects is an error. */
function flatten(obj, file, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") out[key] = v;
    else if (v && typeof v === "object" && !Array.isArray(v)) flatten(v, file, key, out);
    else errors.push(`${file}: "${key}" is not a text`);
  }
  return out;
}

const placeholders = (text) => [...new Set([...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))].sort();

for (const project of ["app", "web"]) {
  if (onlyProject && project !== onlyProject) continue;
  const dir = join(root, project);
  const sourceRaw = read(join(dir, "en.json"));
  if (!sourceRaw) continue;
  const source = flatten(sourceRaw, `${project}/en.json`);
  const total = Object.keys(source).length;
  const pluralBases = new Set(
    Object.keys(source)
      .filter((k) => k.endsWith(".one") && `${k.slice(0, -4)}.other` in source)
      .map((k) => k.slice(0, -4)),
  );
  const pluralBase = (key) => {
    const dot = key.lastIndexOf(".");
    const base = key.slice(0, dot);
    return project === "app" && dot > 0 && CATEGORIES.includes(key.slice(dot + 1)) && pluralBases.has(base)
      ? base
      : null;
  };

  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "en.json").sort()) {
    const lang = file.slice(0, -5);
    if (onlyLang && lang !== onlyLang) continue;
    const name = `${project}/${file}`;
    if (!LANGUAGES.includes(lang)) {
      errors.push(`${name}: not one of ${LANGUAGES.join(", ")}`);
      continue;
    }
    const raw = read(join(dir, file));
    if (!raw) continue;
    const dict = flatten(raw, name);
    let done = 0;
    for (const [key, text] of Object.entries(dict)) {
      const base = pluralBase(key);
      if (!(key in source) && !base) {
        errors.push(`${name}: "${key}" is not in ${project}/en.json`);
        continue;
      }
      if (!text.trim()) {
        errors.push(`${name}: "${key}" is empty (leave a key out to show it in English)`);
        continue;
      }
      const english = base ? source[`${base}.other`] : source[key];
      const drop = (list) => (base ? list.filter((p) => p !== "n") : list);
      const want = drop(placeholders(english));
      const have = drop(placeholders(text));
      if (want.join() !== have.join()) {
        const list = (names) => (names.length ? names.map((p) => `{${p}}`).join(", ") : "none");
        errors.push(`${name}: "${key}" has placeholders ${list(have)}; English has ${list(want)}`);
      }
      if (key in source) done++;
    }
    rows.push({ file: name, done, total });
  }
}

for (const r of rows) {
  const pct = Math.floor((r.done / r.total) * 100);
  console.log(`${r.file.padEnd(16)} ${String(r.done).padStart(5)} / ${r.total}  ${String(pct).padStart(3)}%`);
}
if (errors.length) {
  console.error(`\n${errors.length} problem${errors.length === 1 ? "" : "s"}:\n${errors.join("\n")}`);
  process.exit(1);
}
