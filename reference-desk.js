(function () {
  'use strict';

  var rawCategories = Array.isArray(window.DATA) ? window.DATA.filter(function (cat) {
    return cat && cat.id !== 'top-picks' && Array.isArray(cat.sites) && cat.sites.length;
  }) : [];
  var topCategory = Array.isArray(window.DATA) ? window.DATA.find(function (cat) { return cat.id === 'top-picks'; }) : null;
  var filingGroups = [
    { id: 'ai-assistants', name: 'AI Assistants & Agents', sites: [] },
    { id: 'ai-creative', name: 'AI Image, Video & Audio', sites: [] },
    { id: 'ai-general', name: 'General AI Tools', sites: [] },
    { id: 'console-modding', name: 'Console Modding & Hacks', sites: [] },
    { id: 'writing-research', name: 'Writing & Research', sites: [] },
    { id: 'design-media', name: 'Design & Media', sites: [] },
    { id: 'developer', name: 'Developer Tools', sites: [] },
    { id: 'productivity', name: 'Productivity & Notes', sites: [] },
    { id: 'learning', name: 'Learning & Education', sites: [] },
    { id: 'privacy', name: 'Privacy & Security', sites: [] },
    { id: 'files', name: 'Files, PDFs & Documents', sites: [] },
    { id: 'money-career', name: 'Money & Career', sites: [] },
    { id: 'pirate-library', name: 'Pirate Library', sites: [] },
    { id: 'entertainment', name: 'Games, Movies & Streaming', sites: [] },
    { id: 'youtube-tools', name: 'YouTube & Video Tools', sites: [] },
    { id: 'more', name: 'Everyday & Unusual', sites: [] }
  ];
  var allSites = [];
  var siteByUrl = new Map();
  // Access is recorded per site in access-map.js / data files (open, optional, account).
  var ACCESS_LABEL = { open: 'No login', optional: 'Login optional', account: 'Account required' };
  var ACCESS_TERMS = { open: 'no login no signup no sign up no account instant', optional: 'no login needed login optional account optional', account: 'account required login required' };
  function needsNoLogin(site) { return site.access === 'open' || site.access === 'optional'; }
  function accessTag(site) {
    var tag = document.createElement('span'); tag.className = 'pw-access pw-access--' + (site.access || 'unknown');
    tag.textContent = ACCESS_LABEL[site.access] || 'Access not checked';
    if (site.access === 'optional') tag.title = 'Works without an account; signing up adds saving or more use';
    return tag;
  }

  function cleanUrl(url) { return String(url || '').replace(/\/+$/, ''); }
  function urlKey(url) {
    try { var parsed = new URL(cleanUrl(url)); return parsed.hostname.replace(/^www\./, '').toLowerCase() + parsed.pathname.replace(/\/+$/, '').toLowerCase(); }
    catch (error) { return cleanUrl(url).replace(/^https?:\/\/(www\.)?/i, '').toLowerCase(); }
  }
  function normalize(value) { return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function hostFor(url) { try { return new URL(url).hostname.replace(/^www\./, ''); } catch (error) { return url; } }
  function groupById(id) { return filingGroups.find(function (group) { return group.id === id; }); }
  // Google's favicon service has no icon for these hosts (measured November 2026). Asking only
  // logs a 404 in the console, so their cards show the site's initial instead.
  var NO_FAVICON = [
    'aider.chat', 'andisearch.com', 'ankergames.de', 'chat.together.ai', 'cheat.sh', 'classic.minecraft.net', 'codesandbox.io', 'cron.com',
    'cryptobubbles.net', 'emulatorjs.org', 'everynoise.com', 'eyecannndy.com', 'fast.ai', 'flow.google.com', 'gchq.github.io', 'gimp.org',
    'illuminate.google.com', 'jakearchibald.github.io', 'libgen.li', 'lingva.ml', 'lite.datasette.io', 'lite.koboldai.net', 'mail.proton.me',
    'mathsolver.microsoft.com', 'meet.jit.si', 'mixboard.google.com', 'nand2tetris.org', 'online.stanford.edu', 'pipepipe.dev', 'plainoldrecipe.com',
    'play.rust-lang.org', 'pretendo.network', 'privatebin.net', 'prowritingaid.com', 'psx-place.com', 'regexr.com', 'retroarch.com', 'rutracker.org',
    'scribeocr.com', 'send.vis.ee', 'simpleoptout.com', 'speedcrunch.org', 'squibler.io', 'tails.net', 'ticktick.com', 'tjukanovt.github.io',
    'viliusle.github.io', 'vpngate.net', 'vscode.dev', 'web.postman.co', 'zenpen.io'
  ];
  function faviconFor(url, size) { var host = hostFor(url); return NO_FAVICON.indexOf(host) !== -1 ? '' : 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(host) + '&sz=' + (size || 64); }
  function filingGroupFor(category) {
    var key = normalize((category.id || '') + ' ' + (category.name || ''));
    var id = 'more';
    if (category.group && groupById(category.group)) id = category.group;
    else if (/console mod|homebrew|jailbreak/.test(key)) id = 'console-modding';
    else if (/youtube/.test(key)) id = 'youtube-tools';
    else if (category.id === 'free-no-signups') id = 'design-media';
    else if (category.id === 'free-tools') id = 'productivity';
    else if (/coding|developer|backend|infra|dev tools|ui components/.test(key)) id = 'developer';
    else if (/privacy|security|vpn|ad blocker/.test(key)) id = 'privacy';
    else if (/pdf|file tool|file conversion|document/.test(key)) id = 'files';
    else if (category.type === 'piracy' || /piracy|pirate|top pick movies tv|top pick games software/.test(key)) id = 'pirate-library';
    else if (/gaming|game |movies|movie |streaming|sports/.test(key)) id = 'entertainment';
    else if (/money|finance|career|jobs/.test(key)) id = 'money-career';
    else if (/learning|education|educator|books|reading/.test(key)) id = 'learning';
    else if (/writing|research|docs/.test(key)) id = 'writing-research';
    else if (/meeting|focus|productivity|notes|knowledge|utilities/.test(key)) id = 'productivity';
    else if (/ai.*(video|image|voice|audio|music)|mobile creator ai/.test(key)) id = 'ai-creative';
    else if (/design|creative|creator tools|photography|video editing|website builder/.test(key)) id = 'design-media';
    else if (/llm|assistant|agent|chat|models|answer engine/.test(key)) id = 'ai-assistants';
    else if (/\bai\b|google labs/.test(key)) id = 'ai-general';
    return groupById(id);
  }

  rawCategories.forEach(function (category) {
    var group = filingGroupFor(category);
    category.sites.forEach(function (site) {
      var name = normalize(site.n); var target = group;
      // A batch of additions is dated once, on its category; every site in it inherits the date.
      if (!site.added && category.added) site.added = category.added;
      if (name === 'squoosh') target = groupById('design-media');
      else if (name === 'kroki' || name === 'tableconvert') target = groupById('developer');
      else if (/^(dolphin emulator|pcsx2|rpcs3|ppsspp|duckstation|mgba|snes9x|desmume|retroarch|vimm s lair|emulatorjs|cemu|cemu wii u emulator|shadps4|shadps4 emulator|ryujinx|ryubing|azahar|emudeck|retro game corps|romhack plaza|consolemods wiki)$/.test(name)) target = groupById('console-modding');
      else if (/^(sponsorblock|unhook|yt dlp|freetube|newpipe|pipepipe|libretube|smarttube|grayjay|invidious|revanced|dearrow|return youtube dislike|stacher|parabolic|pinchflat|tubearchivist|youglish)$/.test(name)) target = groupById('youtube-tools');
      target.sites.push(site);
    });
  });
  if (topCategory) {
    var filedUrls = new Set();
    filingGroups.forEach(function (group) { group.sites.forEach(function (site) { filedUrls.add(urlKey(site.u)); }); });
    topCategory.sites.forEach(function (site) {
      var key = urlKey(site.u);
      if (!key || filedUrls.has(key)) return;
      filingGroupFor({ id: 'editor-pick', name: site.s || site.n }).sites.push(site);
      filedUrls.add(key);
    });
  }
  var PINNED_SITES = {
    'console-modding': [
      'Wii Hacks Guide',
      'Wii U Hacks Guide',
      'PPPwn (PS4 11.00 Exploit)',
      'GoldHEN (PS4 Homebrew Enabler)',
      'NH Switch Guide',
      'SwitchBrew Wiki (Switch 1 & Switch 2)'
    ],
    'youtube-tools': [
      'Modded Warfare (YouTube)',
      'MrMario2011 (YouTube)',
      'Blaine Locklair (YouTube)',
      'ReVanced',
      'SmartTube',
      'yt-dlp'
    ]
  };
  var categories = filingGroups.filter(function (group) { return group.sites.length; });
  categories.forEach(function (category) {
    var byKey = new Map();
    category.sites.forEach(function (raw) {
      var key = urlKey(raw.u);
      if (!key) return;
      var prev = byKey.get(key);
      if (!prev || (raw.k && !prev.k) || (raw.s === 'Checked Oct 2026' && prev.s !== 'Checked Oct 2026')) byKey.set(key, raw);
    });
    var pinned = PINNED_SITES[category.id] || [];
    category.sites = Array.from(byKey.values()).sort(function (a, b) {
      var pa = pinned.indexOf(a.n);
      var pb = pinned.indexOf(b.n);
      if (pa !== -1 || pb !== -1) return (pa === -1 ? 999 : pa) - (pb === -1 ? 999 : pb);
      return String(a.n || '').localeCompare(String(b.n || ''), undefined, { sensitivity: 'base' });
    });
  });
  var TOP_GROUPS = ['console-modding', 'youtube-tools'];
  categories.sort(function (a, b) {
    var ta = TOP_GROUPS.indexOf(a.id);
    var tb = TOP_GROUPS.indexOf(b.id);
    if (ta !== -1 || tb !== -1) return (ta === -1 ? 999 : ta) - (tb === -1 ? 999 : tb);
    return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
  });
  categories.forEach(function (category) {
    category.sites.forEach(function (raw) {
      var url = cleanUrl(raw.u); var key = urlKey(url);
      if (!url || siteByUrl.has(key)) return;
      var site = { name: raw.n || hostFor(url), url: url, description: raw.d || '', limit: raw.l || '', source: raw.s || '', access: raw.a || '', added: raw.added || '', categoryId: category.id, categoryName: category.name };
      site.search = normalize([site.name, site.description, site.limit, site.categoryName, site.source, raw.k || '', ACCESS_TERMS[site.access] || ''].join(' '));
      siteByUrl.set(key, site); allSites.push(site);
    });
  });

  allSites.sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }); });

  // Every count and date the page shows is worked out here from the data. A batch of
  // additions carries `added` (YYYY-MM-DD) in its data file, and catalog-audit.js records
  // the day every link was last fetched. Nothing below types a number or a month by hand.
  var audit = window.PWL_AUDIT || {};
  var newestBatch = allSites.reduce(function (max, site) { return site.added > max ? site.added : max; }, '');
  var catalogStats = {
    total: allSites.length,
    open: allSites.filter(needsNoLogin).length,
    checked: audit.checked || '',
    removed: audit.removed || 0,
    updated: [newestBatch, audit.checked || ''].sort().pop(),
    latestDate: newestBatch,
    latest: allSites.filter(function (site) { return newestBatch && site.added === newestBatch; })
  };
  function formatDate(iso) {
    var parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); if (!parts) return '';
    return new Date(Date.UTC(+parts[1], +parts[2] - 1, +parts[3])).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  }
  // CATALOG-END: tools/catalog.mjs runs everything above this line in Node. Keep DOM code below it.

  // Icons are drawn, not typed. Arrow and symbol characters fall back to whatever font the
  // phone has, and iOS swaps several of them for colour emoji.
  var ICONS = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    out: '<path d="M7 17L17 7"/><path d="M8.5 7H17v8.5"/>',
    down: '<path d="M12 5v14"/><path d="M6 13l6 6 6-6"/>',
    up: '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
    close: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
  };
  function icon(name) { return '<svg class="pw-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>'; }
  function label(text, name) { return text + ' ' + icon(name); }

  function findSite(name) { var key = normalize(name); return allSites.find(function (site) { return normalize(site.name) === key; }); }
  // Hero rotation: open a tab and the job is done, no account involved.
  var editorial = ['iLovePDF', 'PairDrop', 'Photopea', 'cobalt', 'Duck.ai', 'Squoosh'].map(findSite).filter(Boolean);
  if (editorial.length < 6) editorial = editorial.concat(allSites.filter(needsNoLogin).slice(0, 6 - editorial.length));

  // Retire the previous account-era interface entirely. Data is already loaded
  // on window; removing the old DOM prevents hidden login markup from remaining
  // in the public page or accessibility tree.
  Array.from(document.body.children).forEach(function (node) { node.remove(); });
  document.body.className = 'desk-body';
  var root = document.createElement('div'); root.className = 'pw-root';
  root.innerHTML = [
    '<a class="pw-skip" href="#pw-search-input">Skip to search</a>',
    '<section class="pw-hero" id="pw-top" aria-label="Powerful Websites search observatory">',
    '<video class="pw-cinema" id="pw-cinema" muted loop playsinline preload="none" poster="assets/observatory-poster.jpg" aria-hidden="true" tabindex="-1"><source src="assets/observatory-cinema.mp4" type="video/mp4"></video><canvas class="pw-field" id="pw-field" aria-hidden="true"></canvas><div class="pw-vignette"></div><div class="pw-cursor-halo" id="pw-cursor" aria-hidden="true"></div>',
    '<header class="pw-header">',
      '<a class="pw-brand" href="./" aria-label="Powerful Websites home"><span class="pw-brand__pulse"></span><span class="pw-brand__name">Powerful Websites</span></a>',
      '<div class="pw-header__readout"><span id="pw-total">0</span> sites / <span id="pw-open-count">0</span> with no login / no paid placement</div>',
      '<nav class="pw-nav" aria-label="Primary"><a href="#pw-directory">Directory</a><a href="youtube.html">YouTube &amp; Mods</a><button id="pw-motion" type="button" aria-pressed="false">Motion on</button><button id="pw-browse" type="button">Browse cards</button><button id="pw-saved" type="button">Saved <span class="pw-nav__count" id="pw-saved-count">0</span></button></nav>',
    '</header>',
    '<div class="pw-stage" id="pw-main"><div class="pw-stage__content">',
      '<p class="pw-kicker">The living index of the useful web</p>',
      '<h1 class="pw-title"><span>Don\'t browse.</span><span data-text="Bend the web.">Bend the web.</span></h1>',
      '<p class="pw-deck"><span id="pw-deck-count"></span> useful websites, each with a plain description and its real limits. Type the job you need done, or pick a category.</p>',
      '<form class="pw-search" id="pw-search" role="search"><div class="pw-search__frame"><span class="pw-search__glyph" aria-hidden="true">' + icon('search') + '</span><input id="pw-search-input" type="search" autocomplete="off" spellcheck="false" placeholder="What do you need to do?" aria-label="Search the directory"><button class="pw-search__submit" type="submit">Find it</button></div><div class="pw-search__under"><span>Press / anywhere to focus</span><span class="pw-search__live" id="pw-search-live" aria-live="polite">Type to search</span></div>',
      '<div class="pw-trails" aria-label="Fast searches"><a class="pw-trail--hub" href="youtube.html">YouTube &amp; Mods hub</a><button type="button" data-query="wii">Wii &amp; Wii U mods</button><button type="button" data-query="ps4">PS4 hacked</button><button type="button" data-query="switch">Switch 1 &amp; 2</button><button type="button" id="pw-trail-open">No login needed</button><button type="button" id="pw-trail-new" hidden></button></div></form>',
    '</div></div>',
    '<aside class="pw-feature" id="pw-feature"><div class="pw-feature__label"><span>No login, just open it</span><span class="pw-feature__index" id="pw-feature-index">01 / 06</span></div><a class="pw-feature__name" id="pw-feature-name" target="_blank" rel="noopener noreferrer"></a><p class="pw-feature__meta" id="pw-feature-meta"></p></aside>',
    '<footer class="pw-dock"><span class="pw-dock__label">Categories</span><div class="pw-category-rail" id="pw-category-rail" aria-label="Website categories"></div><button class="pw-dock__action" id="pw-random" type="button">Random site</button></footer>',
    '</section>',
    '<main class="pw-discovery" id="pw-discover">',
      '<section class="pw-directory pw-directory--primary pw-reveal" id="pw-directory" aria-labelledby="pw-directory-title"><header class="pw-directory__head"><div><p class="pw-section-code">THE COMPLETE DIRECTORY</p><h2 id="pw-directory-title">Find a site.<br><em>Open a card.</em></h2></div><div class="pw-directory__note"><p>Choose a category above or below. Flip <strong>No login</strong> to hide every site that makes you sign up first.</p><p class="pw-update" id="pw-update" hidden></p></div></header><div class="pw-jump" id="pw-jump-bar"><button class="pw-access-switch" type="button" role="switch" aria-checked="false" data-access-switch><span class="pw-access-switch__track" aria-hidden="true"></span><span>No login only</span></button><nav class="pw-jump__links" id="pw-jump" aria-label="Jump to a website category"></nav></div><div class="pw-directory__groups" id="pw-directory-groups"></div></section>',
      '<footer class="pw-footer"><a class="pw-brand" href="#pw-top"><span class="pw-brand__pulse"></span><span class="pw-brand__name">Powerful Websites</span></a><p>Useful websites, filed by hand. No paid placement. Saved links stay in this browser. <span id="pw-footer-dates"></span></p><div><a href="youtube.html">YouTube &amp; Mods</a><a href="tools.html">Site tools</a><a href="faq.html">FAQ</a><a href="best-practices.html">Safety guide</a><a href="https://github.com/hepler1394/powerful-websites-library" rel="noopener noreferrer">GitHub</a><a href="#pw-top">' + label('Top', 'up') + '</a></div></footer>',
    '</main>',
    '<button class="pw-to-top" id="pw-to-top" type="button" aria-label="Scroll back to the top"><span>TOP</span></button>',
    '<button class="pw-backdrop" id="pw-backdrop" type="button" aria-label="Close results"></button>',
    '<aside class="pw-panel" id="pw-panel" aria-hidden="true" aria-labelledby="pw-panel-title"><header class="pw-panel__head"><div><p class="pw-panel__eyebrow" id="pw-panel-label">Results</p><h2 id="pw-panel-title">Results</h2><p class="pw-panel__meta" id="pw-panel-meta"></p><button class="pw-access-switch pw-access-switch--panel" type="button" role="switch" aria-checked="false" data-access-switch><span class="pw-access-switch__track" aria-hidden="true"></span><span>No login only</span></button></div><button class="pw-close" id="pw-close" type="button" aria-label="Close results">' + icon('close') + '</button></header><div class="pw-panel__body"><div class="pw-category-grid" id="pw-category-grid" hidden></div><div class="pw-result-list" id="pw-result-list"></div><div class="pw-empty" id="pw-empty" hidden><strong>No matches.</strong>Try a shorter word, or pick a category below.</div></div><footer class="pw-panel__foot"><button class="pw-more" id="pw-more" type="button" hidden>Show more</button></footer></aside>',
    '<div class="pw-toast" id="pw-toast" role="status" aria-live="polite" hidden></div>'
  ].join('');
  document.body.appendChild(root);

  var panel = document.getElementById('pw-panel'); var backdrop = document.getElementById('pw-backdrop');
  var resultList = document.getElementById('pw-result-list'); var categoryGrid = document.getElementById('pw-category-grid');
  var panelTitle = document.getElementById('pw-panel-title'); var panelLabel = document.getElementById('pw-panel-label'); var panelMeta = document.getElementById('pw-panel-meta');
  var empty = document.getElementById('pw-empty'); var more = document.getElementById('pw-more'); var searchInput = document.getElementById('pw-search-input'); var searchLive = document.getElementById('pw-search-live');
  var currentResults = []; var visibleCount = 10; var currentMode = 'home'; var toastTimer; var searchTimer; var featureIndex = 0;
  var noLogin = (function () {
    var param = new URLSearchParams(location.search).get('login');
    if (param === 'none') return true; if (param === 'any') return false;
    try { return localStorage.getItem('pwl_no_login') === '1'; } catch (error) { return false; }
  })();
  function syncAccessSwitches() {
    document.querySelectorAll('[data-access-switch]').forEach(function (button) { button.setAttribute('aria-checked', String(noLogin)); });
    var trail = document.getElementById('pw-trail-open'); if (trail) trail.setAttribute('aria-pressed', String(noLogin));
    document.body.classList.toggle('pw-no-login', noLogin);
  }
  function setNoLogin(value, options) {
    noLogin = !!value; try { localStorage.setItem('pwl_no_login', noLogin ? '1' : '0'); } catch (error) {}
    syncAccessSwitches(); shelfRedraws.forEach(function (redraw) { redraw(); });
    if (panel.classList.contains('is-open') && lastPanel) showResults(baseResults, lastPanel.title, lastPanel.label, lastPanel.mode);
    if (!options || !options.quiet) toast(noLogin ? 'Showing only sites that work without a login' : 'Showing every site');
  }

  function getFavorites() { try { var data = JSON.parse(localStorage.getItem('pwl_favorites') || '[]'); return Array.isArray(data) ? data : []; } catch (error) { return []; } }
  function isFavorite(url) { return getFavorites().includes(url); }
  function updateSavedCount() { document.getElementById('pw-saved-count').textContent = getFavorites().length; }
  function toast(message) { var node = document.getElementById('pw-toast'); node.textContent = message; node.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { node.hidden = true; }, 1700); }
  function toggleFavorite(site) {
    var favorites = getFavorites(); var index = favorites.indexOf(site.url);
    if (index >= 0) { favorites.splice(index, 1); toast('Removed from this browser'); } else { favorites.push(site.url); toast('Saved in this browser'); }
    localStorage.setItem('pwl_favorites', JSON.stringify(favorites)); updateSavedCount();
    document.querySelectorAll('.pw-save[data-url]').forEach(function (button) { if (button.dataset.url === site.url) { button.setAttribute('aria-pressed', String(index < 0)); button.innerHTML = icon(index < 0 ? 'check' : 'plus'); } });
    if (currentMode === 'saved') showSaved();
  }

  function scoreSite(site, terms) {
    var name = normalize(site.name); var category = normalize(site.categoryName); var score = 0;
    terms.forEach(function (term) { if (name === term) score += 40; else if (name.indexOf(term) === 0) score += 18; else if (name.includes(term)) score += 10; if (category.includes(term)) score += 6; if (site.search.includes(term)) score += 2; });
    return score;
  }
  function searchSites(query) {
    var terms = normalize(query).split(' ').filter(Boolean); if (!terms.length) return [];
    return allSites.map(function (site) { return { site: site, score: scoreSite(site, terms) }; })
      .filter(function (item) { return item.score > 0 && terms.every(function (term) { return item.site.search.includes(term); }); })
      .sort(function (a, b) { return b.score - a.score || a.site.name.localeCompare(b.site.name); }).map(function (item) { return item.site; });
  }

  function createResult(site, index) {
    var article = document.createElement('article'); article.className = 'pw-result'; article.style.animationDelay = Math.min(index * 38, 300) + 'ms';
    var num = document.createElement('span'); num.className = 'pw-result__num'; var resultLogo = document.createElement('img'); var resultIcon = faviconFor(site.url, 128); if (resultIcon) resultLogo.src = resultIcon; else resultLogo.hidden = true; resultLogo.alt = ''; resultLogo.loading = 'lazy'; resultLogo.width = 32; resultLogo.height = 32; var resultIndex = document.createElement('small'); resultIndex.textContent = String(index + 1).padStart(2, '0'); num.append(resultLogo, resultIndex);
    var main = document.createElement('div'); main.className = 'pw-result__main'; var heading = document.createElement('h3'); var link = document.createElement('a');
    link.href = site.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = site.name; heading.appendChild(link);
    var desc = document.createElement('p'); desc.className = 'pw-result__desc'; desc.textContent = site.description;
    var filing = document.createElement('div'); filing.className = 'pw-result__filing'; var cat = document.createElement('span'); cat.textContent = site.categoryName; filing.appendChild(cat);
    filing.insertBefore(accessTag(site), cat);
    if (site.limit && !/^none\b/i.test(site.limit)) { var limit = document.createElement('span'); limit.className = 'pw-result__limit'; limit.textContent = 'Limit: ' + site.limit; filing.appendChild(limit); }
    main.append(heading, desc, filing);
    var save = document.createElement('button'); save.className = 'pw-save'; save.type = 'button'; save.dataset.url = site.url; save.innerHTML = icon(isFavorite(site.url) ? 'check' : 'plus'); save.setAttribute('aria-label', 'Save ' + site.name); save.setAttribute('aria-pressed', String(isFavorite(site.url))); save.addEventListener('click', function () { toggleFavorite(site); });
    article.append(num, main, save); return article;
  }
  function drawResults() {
    var fragment = document.createDocumentFragment(); currentResults.slice(0, visibleCount).forEach(function (site, index) { fragment.appendChild(createResult(site, index)); }); resultList.replaceChildren(fragment);
    empty.hidden = currentResults.length !== 0; more.hidden = visibleCount >= currentResults.length;
  }
  function openPanel() { panel.classList.add('is-open'); backdrop.classList.add('is-open'); panel.setAttribute('aria-hidden', 'false'); document.body.classList.add('pw-panel-open'); }
  function closePanel(options) { panel.classList.remove('is-open'); backdrop.classList.remove('is-open'); panel.setAttribute('aria-hidden', 'true'); document.body.classList.remove('pw-panel-open'); if (!options || !options.keepUrl) history.replaceState(null, '', location.pathname); visual.focusGroup = -1; visual.searchRatio = 0; document.querySelectorAll('.pw-category').forEach(function (button) { button.removeAttribute('aria-current'); }); }
  var baseResults = []; var lastPanel = null;
  function showResults(sites, title, label, mode) {
    baseResults = sites; lastPanel = { title: title, label: label, mode: mode };
    currentResults = noLogin ? sites.filter(needsNoLogin) : sites; visibleCount = 10; currentMode = mode; categoryGrid.hidden = true; resultList.hidden = false; panelTitle.textContent = title; panelLabel.textContent = label;
    var hidden = sites.length - currentResults.length;
    panelMeta.textContent = currentResults.length + (currentResults.length === 1 ? ' site found' : ' sites found') + (hidden ? ' / ' + hidden + ' need an account' : '');
    empty.innerHTML = noLogin && sites.length ? '<strong>Every match needs an account.</strong>Turn off No login only to see them.' : '<strong>No matches.</strong>Try a shorter word, or pick a category below.';
    drawResults(); openPanel();
  }
  function runSearch(query, options) {
    var value = query.trim(); if (!value) { showBrowse(); return; } var matches = searchSites(value); searchLive.textContent = (noLogin ? matches.filter(needsNoLogin) : matches).length + (noLogin ? ' no-login sites match' : ' sites match'); visual.focusGroup = -1; visual.searchRatio = Math.min(1, matches.length / 120 + .16); visual.burst = 1; showResults(matches, value, 'Search', 'search'); if (!options || !options.skipHistory) history.replaceState(null, '', '?q=' + encodeURIComponent(value));
  }
  function showCategory(category, sourceButton, options) {
    closePanel({ keepUrl: true });
    document.querySelectorAll('.pw-category').forEach(function (button) { button.removeAttribute('aria-current'); });
    if (sourceButton) sourceButton.setAttribute('aria-current', 'true');
    visual.focusGroup = categories.indexOf(category); visual.searchRatio = 0; visual.burst = 1;
    var shelf = document.getElementById('pw-shelf-' + category.id);
    if (shelf && shelf.hidden) setNoLogin(false);
    if (shelf) shelf.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (!options || !options.skipHistory) history.replaceState(null, '', '#pw-shelf-' + category.id);
  }
  function showSaved() { var sites = getFavorites().map(function (url) { return siteByUrl.get(urlKey(url)); }).filter(Boolean); showResults(sites, 'Saved sites', 'Kept in this browser only', 'saved'); visual.searchRatio = .45; history.replaceState(null, '', '?view=saved'); }
  function showLatest() { showResults(catalogStats.latest, 'New sites', 'Added ' + formatDate(catalogStats.latestDate), 'latest'); visual.searchRatio = .3; history.replaceState(null, '', '?view=new'); }
  function showBrowse() { closePanel({ keepUrl: true }); var directory = document.getElementById('pw-directory'); if (directory) directory.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); history.replaceState(null, '', '#pw-directory'); }

  var categoryFragment = document.createDocumentFragment(); var gridFragment = document.createDocumentFragment();
  categories.forEach(function (category) {
    var rail = document.createElement('button'); rail.className = 'pw-category'; rail.type = 'button'; rail.innerHTML = category.name + '<span>' + category.sites.length + '</span>'; rail.addEventListener('click', function () { showCategory(category, rail); }); categoryFragment.appendChild(rail);
  });
  document.getElementById('pw-category-rail').appendChild(categoryFragment); categoryGrid.appendChild(gridFragment);
  document.getElementById('pw-total').textContent = catalogStats.total.toLocaleString('en-US'); document.getElementById('pw-open-count').textContent = catalogStats.open.toLocaleString('en-US'); document.getElementById('pw-deck-count').textContent = catalogStats.total.toLocaleString('en-US'); updateSavedCount();
  (function writeDates() {
    var updated = formatDate(catalogStats.updated); var checked = formatDate(catalogStats.checked); var added = catalogStats.latest.length;
    var footer = document.getElementById('pw-footer-dates');
    footer.textContent = !updated ? '' : updated === checked ? 'Updated and every link checked ' + updated + '.' : 'Updated ' + updated + '.' + (checked ? ' Every link checked ' + checked + '.' : '');
    var note = document.getElementById('pw-update'); var chip = document.getElementById('pw-trail-new');
    if (!updated) return;
    note.hidden = false; note.textContent = 'Updated ' + updated;
    if (!added) return;
    var open = document.createElement('button'); open.type = 'button'; open.id = 'pw-latest'; open.innerHTML = label(added + (added === 1 ? ' site added' : ' sites added'), 'out'); open.addEventListener('click', showLatest); note.append(' ', open);
    chip.hidden = false; chip.textContent = added + (added === 1 ? ' new site' : ' new sites'); chip.addEventListener('click', showLatest);
  })();

  function createSiteCard(site, index, variant) {
    var card = document.createElement('article'); card.className = 'pw-site-card' + (variant ? ' pw-site-card--' + variant : ''); card.style.setProperty('--pw-delay', Math.min(index * 45, 360) + 'ms');
    var top = document.createElement('div'); top.className = 'pw-site-card__top';
    var identity = document.createElement('div'); identity.className = 'pw-site-card__identity';
    var logo = document.createElement('span'); logo.className = 'pw-site-card__logo'; var img = document.createElement('img'); var cardIcon = faviconFor(site.url, 128); if (cardIcon) img.src = cardIcon; else img.hidden = true; img.alt = ''; img.loading = 'lazy'; img.width = 42; img.height = 42; var fallback = document.createElement('b'); fallback.textContent = site.name.slice(0, 1).toUpperCase(); img.addEventListener('error', function () { img.hidden = true; }); logo.append(img, fallback);
    var filing = document.createElement('div'); filing.className = 'pw-site-card__filing'; var host = document.createElement('small'); host.textContent = hostFor(site.url); filing.append(host); identity.append(logo, filing);
    var save = document.createElement('button'); save.className = 'pw-save pw-site-card__save'; save.type = 'button'; save.dataset.url = site.url; save.innerHTML = icon(isFavorite(site.url) ? 'check' : 'plus'); save.setAttribute('aria-label', 'Save ' + site.name); save.setAttribute('aria-pressed', String(isFavorite(site.url))); save.addEventListener('click', function () { toggleFavorite(site); }); top.append(identity, save);
    var heading = document.createElement('h3'); var link = document.createElement('a'); link.href = site.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = site.name; heading.appendChild(link);
    var description = document.createElement('p'); description.className = 'pw-site-card__brief'; description.textContent = site.description || 'A useful corner of the web, filed for later.';
    var limitLine = document.createElement('p'); limitLine.className = 'pw-site-card__limit'; limitLine.textContent = !site.limit || /^none\b/i.test(site.limit) ? 'No limits noted' : /^free\b/i.test(site.limit) ? site.limit : 'Limit: ' + site.limit; if (!site.limit || /^none\b/i.test(site.limit)) limitLine.classList.add('is-clear');
    var bottom = document.createElement('div'); bottom.className = 'pw-site-card__bottom'; var category = accessTag(site); var visit = document.createElement('a'); visit.href = site.url; visit.target = '_blank'; visit.rel = 'noopener noreferrer'; visit.setAttribute('aria-label', 'Visit ' + site.name); visit.innerHTML = label('Visit', 'out'); bottom.append(category, visit);
    card.append(top, heading, description, limitLine, bottom);
    card.addEventListener('pointermove', function (event) { var rect = card.getBoundingClientRect(); card.style.setProperty('--pw-x', (event.clientX - rect.left) + 'px'); card.style.setProperty('--pw-y', (event.clientY - rect.top) + 'px'); });
    card.addEventListener('pointerleave', function () { card.style.removeProperty('--pw-x'); card.style.removeProperty('--pw-y'); });
    return card;
  }

  function renderDiscovery() {
    var jump = document.getElementById('pw-jump'); var groups = document.getElementById('pw-directory-groups');
    categories.forEach(function (category, categoryIndex) {
      var anchor = document.createElement('a'); anchor.href = '#pw-shelf-' + category.id; anchor.textContent = String(categoryIndex + 1).padStart(2, '0') + ' ' + category.name; jump.appendChild(anchor);
      var seen = new Set(); var allInShelf = category.sites.map(function (raw) { return siteByUrl.get(urlKey(raw.u)); }).filter(function (site) { if (!site || seen.has(site.url)) return false; seen.add(site.url); return true; }); var sites = allInShelf; var expanded = false;
      var openCount = allInShelf.filter(needsNoLogin).length;
      var shelf = document.createElement('section'); shelf.className = 'pw-category-shelf pw-category-shelf--' + category.id; shelf.id = 'pw-shelf-' + category.id;
      var head = document.createElement('header'); var code = document.createElement('span'); code.className = 'pw-category-shelf__code'; code.textContent = String(categoryIndex + 1).padStart(2, '0'); var titleWrap = document.createElement('div'); var title = document.createElement('h3'); title.textContent = category.name; var countText = document.createElement('p'); titleWrap.append(title, countText); var open = document.createElement('button'); open.type = 'button'; open.innerHTML = label('Show every card', 'down'); open.addEventListener('click', function () { if (!expanded) { expanded = true; drawShelf(); } shelf.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); }); head.append(code, titleWrap, open);
      var cards = document.createElement('div'); cards.className = 'pw-category-shelf__grid';
      var toggle = document.createElement('button'); toggle.className = 'pw-category-shelf__more'; toggle.type = 'button'; toggle.addEventListener('click', function () { expanded = !expanded; drawShelf(); if (!expanded) shelf.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); });
      function drawShelf() {
        sites = noLogin ? allInShelf.filter(needsNoLogin) : allInShelf;
        shelf.hidden = !sites.length; anchor.hidden = !sites.length;
        countText.textContent = noLogin ? sites.length + ' of ' + allInShelf.length + ' work with no login' : allInShelf.length + ' websites / ' + openCount + ' with no login';
        var fragment = document.createDocumentFragment(); (expanded ? sites : sites.slice(0, 6)).forEach(function (site, index) { fragment.appendChild(createSiteCard(site, index)); }); cards.replaceChildren(fragment);
        var fits = sites.length <= 6; open.hidden = fits; toggle.hidden = fits;
        open.innerHTML = expanded ? 'Every card shown' : label('Show every card', 'down'); open.disabled = expanded; toggle.innerHTML = expanded ? label('Show fewer cards', 'up') : label('Show all ' + sites.length + ' websites', 'down'); toggle.setAttribute('aria-expanded', String(expanded));
      }
      shelfRedraws.push(drawShelf);
      shelf.append(head, cards, toggle); groups.appendChild(shelf); drawShelf();
    });
  }
  var shelfRedraws = [];
  renderDiscovery();

  function showFeature(index) { if (!editorial.length) return; featureIndex = (index + editorial.length) % editorial.length; var site = editorial[featureIndex]; var box = document.getElementById('pw-feature'); box.classList.remove('is-switching'); void box.offsetWidth; box.classList.add('is-switching'); var link = document.getElementById('pw-feature-name'); link.textContent = site.name; link.insertAdjacentHTML('beforeend', ' ' + icon('out')); link.href = site.url; document.getElementById('pw-feature-meta').textContent = site.categoryName + ' / ' + hostFor(site.url); document.getElementById('pw-feature-index').textContent = String(featureIndex + 1).padStart(2, '0') + ' / ' + String(editorial.length).padStart(2, '0'); }
  showFeature(0); var featureTimer = setInterval(function () { if (!visual.paused && !panel.classList.contains('is-open')) showFeature(featureIndex + 1); }, 4600);

  document.getElementById('pw-search').addEventListener('submit', function (event) { event.preventDefault(); runSearch(searchInput.value); });
  searchInput.addEventListener('input', function () { clearTimeout(searchTimer); var value = searchInput.value.trim(); if (!value) { searchLive.textContent = 'Type to search'; visual.searchRatio = 0; if (currentMode === 'search') closePanel(); return; } var matches = searchSites(value); searchLive.textContent = (noLogin ? matches.filter(needsNoLogin) : matches).length + (noLogin ? ' no-login sites match' : ' sites match'); visual.searchRatio = Math.min(1, matches.length / 120 + .12); searchTimer = setTimeout(function () { if (value.length > 1) runSearch(value); }, 180); });
  document.querySelectorAll('[data-query]').forEach(function (button) { button.addEventListener('click', function () { searchInput.value = button.dataset.query; runSearch(button.dataset.query); }); });
  document.getElementById('pw-browse').addEventListener('click', showBrowse); document.getElementById('pw-saved').addEventListener('click', showSaved); document.getElementById('pw-close').addEventListener('click', closePanel); backdrop.addEventListener('click', closePanel);
  more.addEventListener('click', function () { visibleCount += 10; drawResults(); });
  function showRandomSignal() {
    var pool = noLogin ? allSites.filter(function (site) { return needsNoLogin(site) && site.categoryId !== 'pirate-library'; }) : allSites;
    var site = pool[Math.floor(Math.random() * pool.length)]; visual.burst = 2; showResults([site], 'A random site', noLogin ? 'No login needed' : 'Picked at random', 'random');
  }
  document.querySelectorAll('[data-access-switch]').forEach(function (button) { button.addEventListener('click', function () { setNoLogin(!noLogin); }); });
  document.getElementById('pw-trail-open').addEventListener('click', function () { if (!noLogin) setNoLogin(true, { quiet: true }); toast('Showing only sites that work without a login'); showBrowse(); });
  syncAccessSwitches();
  document.getElementById('pw-random').addEventListener('click', showRandomSignal); var randomBottom = document.getElementById('pw-random-bottom'); if (randomBottom) randomBottom.addEventListener('click', showRandomSignal);
  document.addEventListener('keydown', function (event) { if (event.key === '/' && document.activeElement !== searchInput) { event.preventDefault(); searchInput.focus(); } if (event.key === 'Escape') { if (panel.classList.contains('is-open')) closePanel(); else { searchInput.value = ''; searchLive.textContent = 'Type to search'; searchInput.blur(); visual.searchRatio = 0; } } });

  var hero = document.getElementById('pw-top'); var cinema = document.getElementById('pw-cinema'); var canvas = document.getElementById('pw-field'); var ctx = canvas.getContext('2d', { alpha: true }); var halo = document.getElementById('pw-cursor');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Phones and Save-Data connections keep the still poster instead of streaming the 1.7 MB loop.
  var allowCinema = window.matchMedia('(min-width: 761px)').matches && !(navigator.connection && navigator.connection.saveData);
  function playCinema() { if (allowCinema && !reduceMotion) cinema.play().catch(function () {}); }
  if (window.matchMedia('(max-width: 480px)').matches) searchInput.placeholder = 'Try pdf, resume, vpn';
  var typewriterText = 'A thousand links are noise until somebody tells you where to start. These are useful sites with plain-English briefs, real limits, and no paid placement deciding the order.';
  var typewriterCopy = document.getElementById('pw-typewriter-copy'); var typewriterStarted = false;
  function typeIntro() {
    if (typewriterStarted || !typewriterCopy) return; typewriterStarted = true;
    if (reduceMotion) { typewriterCopy.textContent = typewriterText; return; }
    var index = 0;
    function nextCharacter() {
      index += 1; typewriterCopy.textContent = typewriterText.slice(0, index);
      if (index < typewriterText.length) { var character = typewriterText.charAt(index - 1); setTimeout(nextCharacter, /[.!?]/.test(character) ? 190 : /[,;]/.test(character) ? 90 : 18 + Math.random() * 24); }
    }
    setTimeout(nextCharacter, 260);
  }
  var visual = { width: 0, height: 0, dpr: 1, particles: [], ripples: [], pointer: { x: -500, y: -500, tx: -500, ty: -500, active: false }, focusGroup: -1, searchRatio: 0, burst: 0, paused: reduceMotion, inView: true, frame: 0, last: 0, raf: 0 };
  var palette = ['#ff2a2a', '#ff6b3d', '#ffb2b2', '#f3f1e8'];
  function pseudo(index, salt) { var x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453; return x - Math.floor(x); }
  function resizeField() {
    var rect = hero.getBoundingClientRect(); visual.width = rect.width; visual.height = rect.height; visual.dpr = Math.min(window.devicePixelRatio || 1, rect.width < 700 ? 1.2 : 1.5); canvas.width = Math.round(rect.width * visual.dpr); canvas.height = Math.round(rect.height * visual.dpr); canvas.style.width = rect.width + 'px'; canvas.style.height = rect.height + 'px'; ctx.setTransform(visual.dpr, 0, 0, visual.dpr, 0, 0);
    var targetCount = rect.width < 700 ? 105 : rect.width < 1100 ? 180 : 270; visual.particles = Array.from({ length: targetCount }, function (_, i) { return { x: pseudo(i, 1) * rect.width, y: pseudo(i, 2) * rect.height, vx: 0, vy: 0, group: i % categories.length, angle: pseudo(i, 3) * Math.PI * 2, radius: 14 + pseudo(i, 4) * 85, speed: .12 + pseudo(i, 5) * .28, size: .7 + pseudo(i, 6) * 1.8, alpha: .2 + pseudo(i, 7) * .7 }; });
    drawField(performance.now(), true);
  }
  function groupPoint(group, time) {
    var angle = group / categories.length * Math.PI * 2 + time * .000012 * (group % 2 ? 1 : -1); var centerX = visual.width * (visual.width < 700 ? .57 : .67); var centerY = visual.height * .48; var rx = visual.width * (visual.width < 700 ? .42 : .28); var ry = visual.height * .31;
    var focus = visual.focusGroup; if (focus >= 0) { if (group === focus) return { x: visual.width * .64, y: visual.height * .47, active: true }; rx *= 1.18; ry *= 1.18; }
    if (visual.searchRatio > 0) { rx *= 1 - visual.searchRatio * .55; ry *= 1 - visual.searchRatio * .55; }
    return { x: centerX + Math.cos(angle) * rx, y: centerY + Math.sin(angle) * ry, active: focus < 0 || group === focus };
  }
  function drawField(time, once) {
    visual.raf = 0; var dt = Math.min(32, time - (visual.last || time)); visual.last = time; visual.frame++;
    ctx.setTransform(visual.dpr, 0, 0, visual.dpr, 0, 0); ctx.clearRect(0, 0, visual.width, visual.height);
    var p = visual.pointer; p.x += (p.tx - p.x) * .16; p.y += (p.ty - p.y) * .16; halo.style.transform = 'translate3d(' + p.x + 'px,' + p.y + 'px,0)';
    var centers = categories.map(function (_, index) { return groupPoint(index, time); });
    ctx.lineWidth = .6; centers.forEach(function (center, index) { var next = centers[(index + 1) % centers.length]; ctx.strokeStyle = 'rgba(243,241,232,' + (visual.focusGroup < 0 ? '.045' : '.02') + ')'; ctx.beginPath(); ctx.moveTo(center.x, center.y); ctx.lineTo(next.x, next.y); ctx.stroke(); });
    visual.particles.forEach(function (point, index) {
      var center = centers[point.group]; var localAngle = point.angle + time * .0001 * point.speed; var compression = 1 - visual.searchRatio * .45; var targetX = center.x + Math.cos(localAngle) * point.radius * compression; var targetY = center.y + Math.sin(localAngle * 1.17) * point.radius * .68 * compression;
      var pull = center.active ? .014 : .006; point.vx += (targetX - point.x) * pull; point.vy += (targetY - point.y) * pull;
      if (p.active) { var dx = point.x - p.x; var dy = point.y - p.y; var distance = Math.sqrt(dx * dx + dy * dy) || 1; if (distance < 155) { var force = (1 - distance / 155) * (center.active ? .58 : .24); point.vx += dx / distance * force; point.vy += dy / distance * force; } }
      if (visual.burst > 0) { var bx = point.x - visual.width * .64; var by = point.y - visual.height * .47; var bd = Math.sqrt(bx * bx + by * by) || 1; point.vx += bx / bd * visual.burst * .42; point.vy += by / bd * visual.burst * .42; }
      point.vx *= .92; point.vy *= .92; point.x += point.vx * dt * .065; point.y += point.vy * dt * .065;
      var activeAlpha = center.active ? point.alpha : point.alpha * .09; if (index % 6 === 0 && center.active) { ctx.strokeStyle = 'rgba(243,241,232,' + activeAlpha * .08 + ')'; ctx.beginPath(); ctx.moveTo(point.x, point.y); ctx.lineTo(center.x, center.y); ctx.stroke(); }
      ctx.fillStyle = palette[point.group % palette.length]; ctx.globalAlpha = activeAlpha; ctx.beginPath(); ctx.arc(point.x, point.y, point.size * (center.active ? 1 : .7), 0, Math.PI * 2); ctx.fill();
    }); ctx.globalAlpha = 1; visual.burst *= .92; if (visual.burst < .01) visual.burst = 0;
    visual.ripples = visual.ripples.filter(function (ripple) { ripple.life += dt; var progress = ripple.life / 900; if (progress >= 1) return false; ctx.strokeStyle = 'rgba(255,41,41,' + (1 - progress) * .5 + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ripple.x, ripple.y, progress * 140, 0, Math.PI * 2); ctx.stroke(); return true; });
    if (!visual.paused && visual.inView && !once && !document.hidden) visual.raf = requestAnimationFrame(drawField);
  }
  function ensureAnimation() { if (!visual.raf && !visual.paused && visual.inView) visual.raf = requestAnimationFrame(drawField); }
  hero.addEventListener('pointermove', function (event) { visual.pointer.tx = event.clientX; visual.pointer.ty = event.clientY; visual.pointer.active = true; ensureAnimation(); });
  hero.addEventListener('pointerleave', function () { visual.pointer.active = false; });
  canvas.addEventListener('pointerdown', function (event) { visual.ripples.push({ x: event.clientX, y: event.clientY, life: 0 }); visual.burst = .7; ensureAnimation(); });
  window.addEventListener('resize', resizeField); document.addEventListener('visibilitychange', function () { if (document.hidden) cinema.pause(); else { if (!visual.paused && visual.inView) playCinema(); ensureAnimation(); } });
  var motionButton = document.getElementById('pw-motion'); function setMotion(paused) { visual.paused = paused; motionButton.setAttribute('aria-pressed', String(paused)); motionButton.textContent = paused ? 'Motion off' : 'Motion on'; if (paused) { cinema.pause(); if (visual.raf) { cancelAnimationFrame(visual.raf); visual.raf = 0; } drawField(performance.now(), true); } else { if (visual.inView) playCinema(); ensureAnimation(); } }
  motionButton.addEventListener('click', function () { setMotion(!visual.paused); });

  if ('IntersectionObserver' in window) {
    var heroObserver = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { visual.inView = entry.isIntersecting; if (!entry.isIntersecting) { cinema.pause(); if (visual.raf) { cancelAnimationFrame(visual.raf); visual.raf = 0; } } else if (!visual.paused) { playCinema(); ensureAnimation(); } }); }, { threshold: .08 }); heroObserver.observe(hero);
    var revealObserver = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .01 }); document.querySelectorAll('.pw-reveal').forEach(function (section) { revealObserver.observe(section); });
    var intro = document.querySelector('.pw-intro'); if (intro) { var typeObserver = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) { typeIntro(); typeObserver.disconnect(); } }); }, { threshold: .25 }); typeObserver.observe(intro); }
  } else { document.querySelectorAll('.pw-reveal').forEach(function (section) { section.classList.add('is-visible'); }); typeIntro(); }

  // The button only appears while scrolling back up, so it never parks on top of a card's Visit link.
  var topButton = document.getElementById('pw-to-top'); var lastScrollY = scrollY; function updateScrollProgress() { var max = Math.max(1, document.documentElement.scrollHeight - innerHeight); var ratio = Math.min(1, scrollY / max); var goingUp = scrollY < lastScrollY - 2; var goingDown = scrollY > lastScrollY + 2; lastScrollY = scrollY; topButton.style.setProperty('--pw-progress', (ratio * 360) + 'deg'); if (scrollY <= Math.max(520, hero.offsetHeight * .65) || goingDown) topButton.classList.remove('is-visible'); else if (goingUp) topButton.classList.add('is-visible'); }
  addEventListener('scroll', updateScrollProgress, { passive: true }); topButton.addEventListener('click', function () { scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); }); updateScrollProgress();

  resizeField(); setMotion(reduceMotion);
  var params = new URLSearchParams(location.search); var query = params.get('q'); var categoryId = params.get('category');
  if (query) { searchInput.value = query; runSearch(query, { skipHistory: true }); }
  else if (params.get('view') === 'saved') showSaved();
  else if (params.get('view') === 'new' && catalogStats.latest.length) showLatest();
  else if (params.get('view') === 'fields') showBrowse();
  else if (/^#pw-(directory|shelf-)/.test(location.hash) && document.querySelector(location.hash)) requestAnimationFrame(function () { document.querySelector(location.hash).scrollIntoView({ block: 'start' }); });
  else if (categoryId) { var initial = categories.find(function (category) { return category.id === categoryId; }); if (initial) showCategory(initial, document.querySelector('.pw-category:nth-child(' + (categories.indexOf(initial) + 1) + ')'), { skipHistory: true }); }

  document.documentElement.classList.remove('desk-loading'); document.documentElement.setAttribute('data-theme', 'dark'); window.__PWL_DESK_READY__ = true;
  console.log('[directory] Ready: ' + allSites.length + ' sites in ' + categories.length + ' categories');
})();
