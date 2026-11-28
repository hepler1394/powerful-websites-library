// tools/check-links.mjs — fetch every outbound link in the library and report the ones that look dead.
//
//   node tools/check-links.mjs [--out=report.json] [--only=dead|doubtful] [--concurrency=16] [--stamp]
//
// No dependencies; needs Node 20 or newer. It checks every catalog site, every
// entry on youtube.html and every plain link written into the other pages.
//
// Each URL is requested with a desktop browser user agent, a 20 second timeout
// and two retries. The verdicts:
//
//   ok        answered 2xx on the address we list
//   moved     answered 2xx, but on a different hostname (rebrand, or a parked domain)
//   blocked   401 / 403 / 405 / 429 / 503 or a bot challenge: probably alive
//   doubtful  timeout, 5xx, TLS problem, or a page that reads like a parked domain
//   dead      DNS does not resolve, connection refused, 404 or 410
//
// Nothing is removed automatically. Load anything that is not "ok" in a real
// browser before you touch the data: a 403 usually means a bot wall, and a 200
// can be a domain squatter. Removals and moves go in catalog-audit.js.
//
// --stamp writes today's date into catalog-checked.js once the pass has finished.
// That file is the only place the "every link checked" date lives; the pages read it.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadCatalog, loadYoutubePage, loadPageLinks } from './catalog.mjs';

const flags = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => { const [k, ...v] = a.slice(2).split('='); return [k, v.length ? v.join('=') : true]; }));
const CONCURRENCY = Number(flags.concurrency || 16);
const TIMEOUT_MS = Number(flags.timeout || 20000);
const RETRIES = 2;

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
  'Cache-Control': 'no-cache',
  'Upgrade-Insecure-Requests': '1'
};

const PARKED = /(domain (name )?(is )?for sale|buy this domain|this domain (may be|is) for sale|domain parking|parked (free|domain)|sedo\.com|hugedomains|dan\.com|afternic|bodis\.com|parkingcrew|domain has expired|account (has been )?suspended|website is no longer available|site can.t be reached|coming soon<\/title>)/i;
const CHALLENGE = /(just a moment|attention required|checking your browser|verify you are human|access denied|are you a robot|captcha|ddos-guard|enable javascript and cookies)/i;

function bareHost(url) { try { return new URL(url).hostname.replace(/^www\./, '').toLowerCase(); } catch (e) { return ''; } }
function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
function errorCode(error) {
  const cause = error && error.cause;
  return (cause && (cause.code || cause.name)) || (error && (error.code || error.name)) || 'ERROR';
}

async function fetchOnce(url) {
  const res = await fetch(url, { headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
  let text = '';
  try {
    const reader = res.body && res.body.getReader();
    const decoder = new TextDecoder('utf-8', { fatal: false });
    let size = 0;
    while (reader && size < 160000) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length; text += decoder.decode(value, { stream: true });
    }
    if (reader) reader.cancel().catch(() => {});
  } catch (e) { /* headers are enough */ }
  const title = (text.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ''])[1].replace(/\s+/g, ' ').trim().slice(0, 140);
  return { status: res.status, finalUrl: res.url, title, text };
}

async function check(entry) {
  let last = null;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    if (attempt) await sleep(1500 * attempt);
    try {
      const r = await fetchOnce(entry.url);
      const from = bareHost(entry.url); const to = bareHost(r.finalUrl);
      const sameSite = from === to || to.endsWith('.' + from) || from.endsWith('.' + to);
      let verdict;
      if (r.status >= 200 && r.status < 300) {
        if (PARKED.test(r.title) || (r.text.length < 6000 && PARKED.test(r.text))) verdict = 'doubtful';
        else if (CHALLENGE.test(r.title)) verdict = 'blocked';
        else verdict = sameSite ? 'ok' : 'moved';
      } else if ([401, 403, 405, 406, 429, 503, 999].includes(r.status)) verdict = 'blocked';
      else if (r.status === 404 || r.status === 410) verdict = 'dead';
      else verdict = 'doubtful';
      last = { verdict, status: r.status, finalUrl: r.finalUrl, title: r.title };
      if (verdict === 'ok' || verdict === 'moved' || verdict === 'blocked') break;
      if (verdict === 'dead' && attempt >= 1) break;
    } catch (error) {
      const code = errorCode(error);
      const gone = /ENOTFOUND|EAI_AGAIN|ECONNREFUSED/.test(code);
      last = { verdict: gone ? 'dead' : 'doubtful', status: 0, error: code, finalUrl: '', title: '' };
    }
  }
  return Object.assign({}, entry, last);
}

async function run() {
  const catalog = loadCatalog();
  const entries = [];
  const seen = new Set();
  function add(name, url, where) {
    const key = url.replace(/\/+$/, '');
    if (seen.has(key)) { entries.find((e) => e.key === key).where.push(where); return; }
    seen.add(key); entries.push({ key, name, url, where: [where] });
  }
  catalog.sites.forEach((s) => add(s.name, s.url, 'catalog:' + s.categoryId));
  loadYoutubePage().forEach((s) => add(s.name, s.url, 'youtube.html'));
  loadPageLinks().forEach((s) => add(s.name, s.url, s.file));

  console.error('Checking ' + entries.length + ' links (' + catalog.sites.length + ' catalog sites)...');
  const results = new Array(entries.length);
  const hostBusy = new Map();
  let next = 0; let done = 0;
  async function worker() {
    while (next < entries.length) {
      const index = next++; const entry = entries[index]; const host = bareHost(entry.url);
      // One request per hostname at a time, so github.com and youtube.com are not hammered.
      const prev = hostBusy.get(host) || Promise.resolve();
      const job = prev.then(() => check(entry));
      hostBusy.set(host, job.then(() => sleep(350), () => {}));
      results[index] = await job;
      done++; if (done % 100 === 0) console.error('  ' + done + ' / ' + entries.length);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const counts = {};
  results.forEach((r) => { counts[r.verdict] = (counts[r.verdict] || 0) + 1; });
  const now = new Date();
  const today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  const report = { checked: today, total: results.length, counts, results };
  if (flags.out) fs.writeFileSync(String(flags.out), JSON.stringify(report, null, 1));

  console.log('Checked ' + results.length + ' links on ' + report.checked + ': ' + Object.keys(counts).sort().map((k) => counts[k] + ' ' + k).join(', '));
  const show = flags.only ? [String(flags.only)] : ['dead', 'doubtful', 'moved'];
  show.forEach((verdict) => {
    const rows = results.filter((r) => r.verdict === verdict);
    if (!rows.length) return;
    console.log('\n' + verdict.toUpperCase() + ' (' + rows.length + ')');
    rows.forEach((r) => console.log('  ' + (r.status || r.error) + '  ' + r.url + (r.finalUrl && r.finalUrl.replace(/\/+$/, '') !== r.key ? '  ->  ' + r.finalUrl : '') + '  [' + r.name + ']' + (r.title ? '  "' + r.title + '"' : '')));
  });

  if (flags.stamp) {
    const file = path.join(ROOT, 'catalog-checked.js');
    const text = fs.readFileSync(file, 'utf8').replace(/window\.PWL_CHECKED = '[^']*';/, "window.PWL_CHECKED = '" + today + "';");
    fs.writeFileSync(file, text);
    console.log('\nStamped catalog-checked.js with ' + today);
  }
}

run().catch((error) => { console.error(error); process.exit(1); });
