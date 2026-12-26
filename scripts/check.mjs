#!/usr/bin/env node
/**
 * Pemeriksaan sebelum deploy. Tanpa dependensi eksternal.
 * Jalankan: node scripts/check.mjs
 * Keluar dengan kode 1 jika ada masalah, sehingga workflow deploy berhenti.
 */
import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SITE = 'https://amas-sync.my.id';
const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);

async function walk(dir, filter, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, filter, out);
    else if (filter(full)) out.push(full);
  }
  return out;
}

const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const htmlFiles = await walk(ROOT, (f) => f.endsWith('.html'));
const jsFiles = await walk(path.join(ROOT, 'src/js'), (f) => f.endsWith('.js'));

// 1. Kunci i18n: setiap data-i18n harus ada di kedua bahasa
const { TRANSLATIONS } = await import(pathToFileURL(path.join(ROOT, 'src/js/config/translations.js')).href);
for (const lang of ['id', 'en']) {
  if (!TRANSLATIONS[lang]) fail('translations.js', `bahasa "${lang}" tidak ada`);
}
const idKeys = new Set(Object.keys(TRANSLATIONS.id || {}));
const enKeys = new Set(Object.keys(TRANSLATIONS.en || {}));
for (const k of idKeys) if (!enKeys.has(k)) fail('translations.js', `kunci "${k}" belum ada di en`);
for (const k of enKeys) if (!idKeys.has(k)) fail('translations.js', `kunci "${k}" belum ada di id`);

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  for (const m of html.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)) {
    const key = m[1];
    if (!idKeys.has(key) || !enKeys.has(key)) fail(rel(file), `data-i18n "${key}" tidak punya terjemahan lengkap`);
  }

  // 2. JSON-LD harus valid
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { fail(rel(file), `JSON-LD tidak valid: ${e.message}`); }
  }

  // 3. Referensi lokal (src/href) harus ada di disk
  for (const m of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|mailto:|tel:|data:|#|javascript:)/.test(ref) || ref.startsWith('//')) continue;
    const clean = ref.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = clean.startsWith('/') ? path.join(ROOT, clean) : path.resolve(path.dirname(file), clean);
    if (!existsSync(target)) fail(rel(file), `referensi tidak ditemukan: ${ref}`);
  }
}

// 4. Import relatif di JS harus ada
for (const file of jsFiles) {
  const src = await readFile(file, 'utf8');
  for (const m of src.matchAll(/(?:import|export)[^'"]*from\s+['"](\.[^'"]+)['"]/g)) {
    const target = path.resolve(path.dirname(file), m[1]);
    if (!existsSync(target)) fail(rel(file), `import tidak ditemukan: ${m[1]}`);
  }
}

// 4b. url() dan @import di CSS harus ada di disk
const cssFiles = await walk(path.join(ROOT, 'src/css'), (f) => f.endsWith('.css'));
for (const file of cssFiles) {
  const css = await readFile(file, 'utf8');
  for (const m of css.matchAll(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)|@import\s+url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g)) {
    const ref = m[1] || m[2];
    if (/^(https?:|data:|#)/.test(ref)) continue;
    const clean = ref.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(file), clean);
    if (!existsSync(target)) fail(rel(file), `url() tidak ditemukan: ${ref}`);
  }
}

// 5. Manifest dan sitemap
try { JSON.parse(await readFile(path.join(ROOT, 'manifest.webmanifest'), 'utf8')); }
catch (e) { fail('manifest.webmanifest', `JSON tidak valid: ${e.message}`); }

const sitemap = await readFile(path.join(ROOT, 'sitemap.xml'), 'utf8');
for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const loc = m[1];
  if (!loc.startsWith(SITE)) { fail('sitemap.xml', `loc di luar domain: ${loc}`); continue; }
  const local = loc.slice(SITE.length) || '/';
  const target = path.join(ROOT, local.endsWith('/') ? path.join(local, 'index.html') : local);
  if (!existsSync(target)) fail('sitemap.xml', `halaman tidak ada di disk: ${loc}`);
}

// 6. Halaman yang noindex tidak boleh ada di sitemap
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) {
    const url = `${SITE}/${rel(file)}`;
    if (sitemap.includes(url)) fail('sitemap.xml', `halaman noindex ikut di sitemap: ${url}`);
  }
}

if (errors.length) {
  console.error(`Pemeriksaan gagal (${errors.length} masalah):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`Pemeriksaan lolos: ${htmlFiles.length} halaman HTML, ${idKeys.size} kunci i18n, ${jsFiles.length} modul JS.`);
