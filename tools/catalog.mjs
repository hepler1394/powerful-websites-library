// tools/catalog.mjs — load the catalog in Node exactly as the browser builds it.
//
//   node tools/catalog.mjs            print totals and the size of each shelf
//   node tools/catalog.mjs --json     print every site as JSON
//
// There is no build step. The data lives in index.html (inline DATA) and the
// data-extra-*.js files, and is merged, audited and filed at page load. This
// module runs those same scripts, in the order index.html loads them, inside a
// vm sandbox, then runs the catalog half of reference-desk.js (everything
// above its CATALOG-END marker), so the numbers here are the numbers a
// visitor sees.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MARKER = '// CATALOG-END';

function read(file) { return fs.readFileSync(path.join(ROOT, file), 'utf8'); }

export function loadCatalog() {
  const html = read('index.html');
  const inline = html.match(/<script>\s*(const DATA = \[[\s\S]*?)<\/script>/);
  if (!inline) throw new Error('index.html: inline DATA script not found');

  const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1].replace(/\?.*$/, ''));
  const deskIndex = scripts.indexOf('reference-desk.js');
  if (deskIndex === -1) throw new Error('index.html: reference-desk.js is not loaded');
  const dataScripts = scripts.slice(0, deskIndex);

  const logs = [];
  const sandbox = { URL, URLSearchParams, console: { log: (...a) => logs.push(a.join(' ')), warn() {}, error() {} } };
  vm.createContext(sandbox);
  vm.runInContext('var window = globalThis;', sandbox);
  vm.runInContext(inline[1], sandbox, { filename: 'index.html#DATA' });
  for (const file of dataScripts) vm.runInContext(read(file), sandbox, { filename: file });

  const desk = read('reference-desk.js');
  const cut = desk.indexOf(MARKER);
  if (cut === -1) throw new Error('reference-desk.js: ' + MARKER + ' marker not found');
  const head = desk.slice(0, cut).replace(/^\(function \(\) \{/, '');
  const built = vm.runInContext('(function () {' + head + '\n return { allSites: allSites, categories: categories, stats: catalogStats }; })()', sandbox, { filename: 'reference-desk.js#catalog' });

  // Which file each URL was written in, so a dead link can be traced to its source line.
  const sources = {};
  const files = ['index.html', ...dataScripts.filter((f) => /^data-extra/.test(f))];
  for (const file of files) {
    const text = read(file);
    for (const m of text.matchAll(/\bu:\s*(["'])(.*?)\1/g)) (sources[m[2]] ||= []).push(file);
  }

  return { sites: built.allSites, categories: built.categories, stats: built.stats, dataScripts, logs, sources };
}

// The YouTube and modding page keeps its own list inline.
export function loadYoutubePage() {
  const html = read('youtube.html');
  const out = [];
  for (const m of html.matchAll(/\{\s*n:\s*'((?:[^'\\]|\\.)*)',\s*u:\s*'([^']+)'/g)) out.push({ name: m[1], url: m[2], file: 'youtube.html' });
  return out;
}

// Plain <a href="http..."> links written into the static pages.
export function loadPageLinks() {
  const out = [];
  for (const file of ['faq.html', 'best-practices.html', 'tools.html', 'youtube.html', '404.html']) {
    const html = read(file).replace(/<script[\s\S]*?<\/script>/g, '');
    for (const m of html.matchAll(/<a\b[^>]*\bhref="(https?:\/\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
      out.push({ name: m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), url: m[1].replace(/&amp;/g, '&'), file });
    }
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const catalog = loadCatalog();
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(catalog.sites.map((s) => ({ name: s.name, url: s.url, category: s.categoryId, access: s.access, added: s.added || '', description: s.description, limit: s.limit })), null, 2));
  } else {
    const open = catalog.sites.filter((s) => s.access === 'open' || s.access === 'optional').length;
    console.log(catalog.sites.length + ' sites, ' + open + ' usable with no login, ' + catalog.categories.length + ' shelves');
    console.log('updated ' + catalog.stats.updated + ', links checked ' + catalog.stats.checked + ', added in the latest update ' + catalog.stats.latest.length);
    for (const c of catalog.categories) console.log(String(c.sites.length).padStart(5) + '  ' + c.name);
    console.log(loadYoutubePage().length + ' entries on youtube.html');
  }
}
