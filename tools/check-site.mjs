// tools/check-site.mjs — the repo's only check. No dependencies, no build.
//
//   node tools/check-site.mjs        (or: npm run check)
//
// It fails when something that silently rots has rotted:
//   1. a page loads a local file that does not exist
//   2. the service worker's offline list differs from what index.html loads
//   3. a catalog entry is missing a field, has a bad URL or an unknown access flag
//   4. a page states a site count or an "updated" date by hand instead of computing it
//   5. an emoji, or a symbol character used as an icon, is back in the source
// Dead links are a separate, slower job: tools/check-links.mjs.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadCatalog, loadYoutubePage } from './catalog.mjs';

const problems = [];
const fail = (where, what) => problems.push(where + ': ' + what);
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(ROOT, file.replace(/[?#].*$/, '')));

const PAGES = ['index.html', 'youtube.html', 'tools.html', 'faq.html', 'best-practices.html', '404.html'];

// 1. Local files a page loads
for (const page of PAGES) {
  const html = read(page);
  const refs = [...html.matchAll(/<(?:script|img|source|video)\b[^>]*?\bsrc="([^"]+)"/g), ...html.matchAll(/<link\b[^>]*?\bhref="([^"]+)"/g), ...html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|data:|mailto:|#|javascript:)/.test(ref) || ref === './' || ref === '/' || ref.startsWith('./?') || ref.startsWith('./#') || ref.startsWith('/?')) continue;
    if (!exists(ref.replace(/^\//, ''))) fail(page, 'loads or links "' + ref + '", which is not in the repo');
  }
}

// 2. Service worker list against index.html
{
  const index = read('index.html');
  const loaded = [...index.matchAll(/<script src="([^"]+)"><\/script>/g), ...index.matchAll(/<link rel="stylesheet"\s+href="((?!https?:)[^"]+)"/g)].map((m) => '/' + m[1]);
  const cached = [...read('sw.js').matchAll(/^\s*'(\/[^']*)',?$/gm)].map((m) => m[1]);
  for (const url of loaded) if (!cached.includes(url)) fail('sw.js', 'does not cache ' + url + ', which index.html loads');
  for (const url of cached) if (url !== '/' && !exists(url.slice(1))) fail('sw.js', 'caches ' + url + ', which is not in the repo');
  for (const url of cached) if (/\.(js|css)(\?|$)/.test(url) && !/pages\.css/.test(url) && !loaded.includes(url)) fail('sw.js', 'caches ' + url + ', but index.html loads a different version or not at all');
  const versions = (name) => new Set(PAGES.flatMap((p) => [...read(p).matchAll(new RegExp(name.replace('.', '\\.') + '\\?v=(\\d+)', 'g'))].map((m) => m[1])));
  for (const sheet of ['pages.css', 'reference-desk.css']) if (versions(sheet).size > 1) fail(sheet, 'pages load different versions: ' + [...versions(sheet)].join(', '));
}

// 3. Catalog entries
const catalog = loadCatalog();
{
  const seen = new Map();
  for (const site of catalog.sites) {
    const where = 'catalog "' + site.name + '"';
    if (!site.name) fail('catalog ' + site.url, 'has no name');
    if (!site.description) fail(where, 'has no description');
    if (!['open', 'optional', 'account'].includes(site.access)) fail(where, 'has access "' + site.access + '" (want open, optional or account)');
    try { const u = new URL(site.url); if (!/^https?:$/.test(u.protocol)) throw new Error('protocol'); if (u.search && /(\bref=|utm_|aff|partner|coupon)/i.test(u.search)) fail(where, 'URL carries a tracking or affiliate parameter: ' + site.url); }
    catch (e) { fail(where, 'URL does not parse: ' + site.url); }
    const key = site.name.toLowerCase();
    if (seen.has(key) && seen.get(key) !== site.url) fail(where, 'name is used by two entries: ' + seen.get(key) + ' and ' + site.url);
    seen.set(key, site.url);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(catalog.stats.checked)) fail('catalog-checked.js', 'PWL_CHECKED is not a YYYY-MM-DD date');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(catalog.stats.updated)) fail('data files', 'no batch carries an `added` date');
  for (const entry of loadYoutubePage()) { try { new URL(entry.url); } catch (e) { fail('youtube.html "' + entry.name + '"', 'URL does not parse'); } }
}

// 4. Counts and dates typed by hand. The catalog data is exempt: a description may say "100+ companies".
{
  const MONTH = '(january|february|march|april|may|june|july|august|september|october|november|december)';
  const rules = [
    [new RegExp('\\b\\d{1,3}(,\\d{3})+\\+?\\s+(useful\\s+)?(web)?sites\\b', 'i'), 'a site count'],
    [new RegExp('\\b\\d{2,}\\+?\\s+(useful\\s+|free\\s+)?(websites|sites|tools|categories|resources)\\b', 'i'), 'a count'],
    [new RegExp('\\b(updated|checked|last updated|last checked)\\s+' + MONTH + '\\s+(\\d{1,2},\\s+)?20\\d\\d', 'i'), 'a date'],
    [/<lastmod>/, 'a sitemap date']
  ];
  const sources = {
    'index.html': read('index.html').replace(/<script>\s*const DATA = \[[\s\S]*?<\/script>/, ''),
    'reference-desk.js': read('reference-desk.js'),
    'youtube.html': read('youtube.html').replace(/var SECTIONS = \[[\s\S]*?\n      \];/, ''),
    'tools.html': read('tools.html'), 'faq.html': read('faq.html'), 'best-practices.html': read('best-practices.html'),
    '404.html': read('404.html'), 'manifest.json': read('manifest.json'), 'sitemap.xml': read('sitemap.xml')
  };
  for (const [file, text] of Object.entries(sources)) {
    text.split('\n').forEach((line, i) => {
      if (/^\s*(\/\/|\/\*|\*)/.test(line)) return;
      for (const [re, what] of rules) { const m = line.match(re); if (m) fail(file + ':' + (i + 1), 'states ' + what + ' by hand: "' + m[0] + '"'); }
    });
  }
}

// 5. Emoji anywhere, and symbol characters standing in for icons in anything a visitor sees
{
  const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;
  const glyphIcon = /[\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{25A0}-\u{25FF}\u{00D7}]/u;
  const files = fs.readdirSync(ROOT).filter((f) => /\.(js|html|css|json|md|xml)$/.test(f)).concat(fs.readdirSync(path.join(ROOT, 'tools')).map((f) => 'tools/' + f));
  for (const file of files) {
    read(file).split('\n').forEach((line, i) => {
      const m = line.match(emoji);
      if (m) fail(file + ':' + (i + 1), 'contains the emoji U+' + m[0].codePointAt(0).toString(16).toUpperCase());
      if (/\.(html|css)$/.test(file) || file === 'reference-desk.js') {
        if (/^\s*(\/\/|\/\*|\*)/.test(line)) return;
        const g = line.match(glyphIcon);
        if (g) fail(file + ':' + (i + 1), 'uses the character U+' + g[0].codePointAt(0).toString(16).toUpperCase() + ' where an SVG icon or a word belongs');
      }
    });
  }
}

const open = catalog.sites.filter((s) => s.access === 'open' || s.access === 'optional').length;
console.log(catalog.sites.length + ' sites (' + open + ' with no login) on ' + catalog.categories.length + ' shelves; updated ' + catalog.stats.updated + ', links checked ' + catalog.stats.checked + '.');
if (problems.length) {
  console.error('\n' + problems.length + ' problem' + (problems.length === 1 ? '' : 's') + ':');
  problems.forEach((p) => console.error('  ' + p));
  process.exit(1);
}
console.log('check-site: all checks passed.');
