// data-extra-17.js — November 2026 additions. Every entry was opened in a browser on
// November 27, 2026 and described from what the page showed, not from its own sales copy.
// All 66 answered again in the full link check on November 28.
// a = access (open: no account needed, optional: works without one, account: sign-in required).
// `added` dates the batch: the page works out "updated" and the new-sites list from it.
(function () {
  'use strict';
  if (typeof DATA === 'undefined') return;

  var ADDED = '2026-11-27';
  var CATEGORIES = [
    {
      id: 'nov-2026-ai-assistants',
      group: 'ai-assistants',
      name: 'AI Assistants & Agents',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "WebLLM Chat", u: "https://chat.webllm.ai", d: "Chat with a small open model that downloads once and then runs inside your browser on WebGPU, with no server in between.", l: "Needs a recent browser and a capable graphics chip; small models get more wrong than the big hosted ones", s: "Checked Nov 2026", a: "open", k: "local llm in browser webgpu private offline chat llama no server" }
      ]
    },
    {
      id: 'nov-2026-ai-general',
      group: 'ai-general',
      name: 'General AI Tools',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "LiveBench", u: "https://livebench.ai", d: "Benchmark that hands AI models long real jobs (slide decks, research reports, bug fixes) and grades what comes back, using fresh tasks they cannot have memorized.", l: "Run by Abacus AI, which sells an agent built on the results", s: "Checked Nov 2026", a: "open", k: "llm benchmark leaderboard compare models agents contamination free" }
      ]
    },
    {
      id: 'nov-2026-developer',
      group: 'developer',
      name: 'Developer Tools',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "Bruno", u: "https://www.usebruno.com", d: "Open-source API client for REST, GraphQL, gRPC and WebSocket that keeps collections as plain files in your own repo instead of a cloud account.", l: "Desktop app; some team features are paid", s: "Checked Nov 2026", a: "open", k: "api client postman alternative offline git rest graphql" },
        { n: "Datasette Lite", u: "https://lite.datasette.io", d: "Datasette running in a browser tab on WebAssembly: open a SQLite database and browse or query it with SQL, with no server.", l: "The first visit downloads Python and takes several seconds", s: "Checked Nov 2026", a: "open", k: "sqlite browser explore database sql wasm datasette" },
        { n: "drawDB", u: "https://www.drawdb.app/editor", d: "Draw database tables and relationships in the browser, then export SQL for MySQL, PostgreSQL, SQLite, MariaDB, SQL Server or Oracle.", l: "Sharing and team features need an account; the editor does not", s: "Checked Nov 2026", a: "open", k: "database diagram er schema sql designer no login" },
        { n: "DuckDB Web Shell", u: "https://shell.duckdb.org", d: "A DuckDB SQL prompt that runs in the browser through WebAssembly. Import a file or load a sample dataset and query it without installing anything.", l: "Limited by your browser's memory", s: "Checked Nov 2026", a: "open", k: "sql in browser duckdb wasm query csv parquet" },
        { n: "Learn X in Y Minutes", u: "https://learnxinyminutes.com", d: "One long commented code file per programming language that walks through the whole syntax by example. Good for a language you half know.", l: "Community-written, so depth varies by language", s: "Checked Nov 2026", a: "open", k: "programming language syntax cheat sheet tour examples" },
        { n: "MDN Web Docs", u: "https://developer.mozilla.org", d: "Reference documentation for HTML, CSS, JavaScript and browser APIs, with a browser-support table on each feature.", l: "None", s: "Checked Nov 2026", a: "open", k: "html css javascript reference documentation web api browser compatibility mozilla" },
        { n: "OpenCode", u: "https://opencode.ai", d: "Open-source coding agent for the terminal, desktop and phone that works with models from 200+ providers, or with the free ones it starts with.", l: "The stronger models need your own API key or subscription", s: "Checked Nov 2026", a: "open", k: "ai coding agent terminal open source cli claude gpt gemini" },
        { n: "The Modern JavaScript Tutorial", u: "https://javascript.info", d: "A complete JavaScript course in the browser, from the basics to browser APIs, with tasks at the end of each chapter.", l: "The EPUB and PDF editions are paid; the site is free", s: "Checked Nov 2026", a: "open", k: "learn javascript tutorial course free beginner" }
      ]
    },
    {
      id: 'nov-2026-design-media',
      group: 'design-media',
      name: 'Design & Media',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "Artvee", u: "https://artvee.com", d: "Browse and download high-resolution scans of public-domain paintings, posters and illustrations, sorted by artist, movement and subject.", l: "A paid Pro tier exists; check the rights note on a work before commercial use", s: "Checked Nov 2026", a: "open", k: "public domain art paintings posters download high resolution" },
        { n: "fffuel", u: "https://www.fffuel.co", d: "Free SVG generators for blobs, lines, patterns, gradients and textured backgrounds: adjust the sliders and copy the SVG.", l: "Has sponsor links", s: "Checked Nov 2026", a: "open", k: "svg generator blob wave noise gradient pattern background" },
        { n: "Polotno Studio", u: "https://polotno.com/studio", d: "A Canva-style design editor that opens straight onto a blank canvas, with templates, text, drawing, resize and download and no account.", l: "None", s: "Checked Nov 2026", a: "open", k: "canva alternative design editor social post no login" },
        { n: "Public Domain Image Archive", u: "https://pdimagearchive.org", d: "More than 10,000 hand-picked out-of-copyright images, free to download and reuse, browsable by artist, century, style and theme.", l: "Small next to the stock sites, on purpose", s: "Checked Nov 2026", a: "open", k: "public domain images vintage illustrations free reuse" },
        { n: "RAWGraphs", u: "https://app.rawgraphs.io", d: "Paste spreadsheet data, pick from about 30 chart types, many of them ones a spreadsheet will not draw, and export the result. Open source.", l: "Makes a static chart to finish elsewhere, not a dashboard", s: "Checked Nov 2026", a: "open", k: "chart maker data visualization csv svg open source" },
        { n: "Wavacity", u: "https://wavacity.com", d: "The Audacity audio editor ported to the browser: record, cut, layer tracks and apply effects with the same interface and no install.", l: "An early version (0.1), laid out for desktop screens", s: "Checked Nov 2026", a: "open", k: "audacity online audio editor record trim browser" }
      ]
    },
    {
      id: 'nov-2026-writing-research',
      group: 'writing-research',
      name: 'Writing & Research',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "CORE", u: "https://core.ac.uk", d: "Search hundreds of millions of open-access research papers gathered from university repositories and journals.", l: "Coverage depends on what each repository shares", s: "Checked Nov 2026", a: "open", k: "open access research papers search academic free full text" },
        { n: "Detexify", u: "https://detexify.kirelabs.org", d: "Draw a math symbol with a mouse or finger and get the LaTeX command for it. Runs in the browser and works offline after the first visit.", l: "None", s: "Checked Nov 2026", a: "open", k: "latex symbol lookup draw math command" },
        { n: "TinEye", u: "https://tineye.com", d: "Upload or paste an image to find where else it appears online. Useful for tracing where a photo came from.", l: "Finds copies and edits of the same image, not lookalikes", s: "Checked Nov 2026", a: "open", k: "reverse image search find source photo verify" },
        { n: "Zotero", u: "https://www.zotero.org", d: "Free reference manager: collect papers and web pages from the browser, organize and annotate them, and cite them as you write.", l: "File sync beyond the free allowance is paid", s: "Checked Nov 2026", a: "open", k: "reference manager citations bibliography research papers" }
      ]
    },
    {
      id: 'nov-2026-learning',
      group: 'learning',
      name: 'Learning & Education',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "Advent of Code", u: "https://adventofcode.com", d: "A new programming puzzle every day in December, solvable in any language. Past years stay open.", l: "You sign in to get your own puzzle input", s: "Checked Nov 2026", a: "account", k: "programming puzzles december coding challenge practice" },
        { n: "IMSLP", u: "https://imslp.org", d: "Public-domain sheet music library: hundreds of thousands of scores and parts to download as PDF, plus recordings.", l: "Copyright terms differ by country, so read the notice on a score before you reuse it", s: "Checked Nov 2026", a: "open", k: "free sheet music classical scores pdf public domain" },
        { n: "Kiwix", u: "https://kiwix.org", d: "Download Wikipedia and other reference sites as single files and read them with no internet connection.", l: "The complete English Wikipedia is a very large download; smaller editions exist", s: "Checked Nov 2026", a: "open", k: "offline wikipedia download zim reader no internet" },
        { n: "Language Transfer", u: "https://www.languagetransfer.org", d: "Free audio courses that teach by having you build sentences out loud: Spanish, French, German, Italian, Greek, Arabic, Turkish and Swahili.", l: "Audio only; the courses vary in length", s: "Checked Nov 2026", a: "open", k: "learn language free audio course spanish french german" },
        { n: "NandGame", u: "https://nandgame.com", d: "Build a working computer one puzzle at a time, starting from a single NAND gate and ending with a programmable machine.", l: "None", s: "Checked Nov 2026", a: "open", k: "logic gates build a computer puzzle game learn hardware" },
        { n: "Nand to Tetris", u: "https://www.nand2tetris.org", d: "The course behind The Elements of Computing Systems: lectures, projects and tools for building a computer and its software from logic gates up, all free.", l: "A long course; plan on weeks", s: "Checked Nov 2026", a: "open", k: "build a computer course logic gates operating system free" },
        { n: "The Missing Semester", u: "https://missing.csail.mit.edu", d: "MIT's short course on the tools computer science classes skip: the command line, a text editor, version control and more.", l: "None", s: "Checked Nov 2026", a: "open", k: "mit course shell git vim command line tools" },
        { n: "WorldCat", u: "https://search.worldcat.org", d: "Search one catalog of library collections and see which libraries near you hold a book, film or album.", l: "Shows who owns a copy, not whether it is on the shelf; lists need an account", s: "Checked Nov 2026", a: "open", k: "find book in library near me catalog" }
      ]
    },
    {
      id: 'nov-2026-privacy',
      group: 'privacy',
      name: 'Privacy & Security',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "Blacklight", u: "https://themarkup.org/blacklight", d: "Enter a website address and get a live scan of the trackers and other user-tracking technology it loads.", l: "Scans the page as a logged-out visitor", s: "Checked Nov 2026", a: "open", k: "website privacy inspector trackers scan the markup" },
        { n: "Ente Auth", u: "https://ente.com/auth", d: "Open-source authenticator for two-factor codes, with end-to-end encrypted backup and sync across phone, desktop and web.", l: "Backup and sync need a free account", s: "Checked Nov 2026", a: "optional", k: "2fa authenticator totp open source encrypted backup" },
        { n: "Exodus Privacy", u: "https://reports.exodus-privacy.eu.org", d: "Look up an Android app and see which trackers are built into it and which permissions it asks for.", l: "Android only; a tracker in the code is not proof it is switched on", s: "Checked Nov 2026", a: "open", k: "android app trackers permissions privacy report" },
        { n: "Onetime Secret", u: "https://onetimesecret.com", d: "Turn a password or API key into a link that can be opened once and is then gone.", l: "Custom domains and other extras are paid", s: "Checked Nov 2026", a: "open", k: "share password securely one time link self destruct secret" },
        { n: "Passkeys.directory", u: "https://passkeys.directory", d: "Community index of websites and apps that let you sign in with a passkey, filterable by sign-in or second-factor support.", l: "Listings are user-submitted", s: "Checked Nov 2026", a: "open", k: "passkeys supported sites list passwordless" },
        { n: "Simple Opt Out", u: "https://simpleoptout.com", d: "Direct links to the buried pages where 100+ companies let you opt out of having your data shared or sold.", l: "US companies; you still click through each one", s: "Checked Nov 2026", a: "open", k: "opt out data sharing privacy banks retailers marketing" }
      ]
    },
    {
      id: 'nov-2026-productivity',
      group: 'productivity',
      name: 'Productivity & Notes',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "Super Productivity", u: "https://super-productivity.com", d: "Open-source task manager with time tracking, timeboxing and a focus mode. Runs in the browser or as an app, and your data stays on your device.", l: "Sync between devices is optional and yours to set up", s: "Checked Nov 2026", a: "open", k: "todo list time tracking pomodoro open source offline" }
      ]
    },
    {
      id: 'nov-2026-files',
      group: 'files',
      name: 'Files, PDFs & Documents',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "FilePizza", u: "https://file.pizza", d: "Drop a file and get a link; it streams from your browser straight to theirs, peer to peer.", l: "Your tab has to stay open until they finish downloading", s: "Checked Nov 2026", a: "open", k: "file transfer p2p share send large files browser" },
        { n: "LocalSend", u: "https://localsend.org", d: "Send files between phones and computers on the same network with no internet and no account. Open source, for Windows, macOS, Linux, Android and iOS.", l: "Both devices need the app", s: "Checked Nov 2026", a: "open", k: "airdrop alternative local file transfer wifi offline" },
        { n: "PrintFriendly", u: "https://www.printfriendly.com", d: "Paste a link and get the page without ads or clutter, ready to print or save as a PDF.", l: "Paid plans exist for the extra PDF tools", s: "Checked Nov 2026", a: "open", k: "print web page without ads save as pdf clean article" }
      ]
    },
    {
      id: 'nov-2026-money-career',
      group: 'money-career',
      name: 'Money & Career',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "Actual Budget", u: "https://actualbudget.org", d: "Open-source envelope budgeting app where you own the data, with multi-device sync and optional end-to-end encryption.", l: "You host it yourself or pay a hosting service to run it", s: "Checked Nov 2026", a: "open", k: "budget app envelope open source self hosted ynab alternative" },
        { n: "Spliit", u: "https://spliit.app", d: "Split shared costs for a trip or a flat: make a group, add expenses, and see who owes whom. No account; you share the group link.", l: "Anyone with the link can open the group", s: "Checked Nov 2026", a: "open", k: "split expenses bills friends trip splitwise alternative no account" }
      ]
    },
    {
      id: 'nov-2026-everyday',
      group: 'more',
      name: 'Everyday & Unusual',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "Cloudflare Speed Test", u: "https://speed.cloudflare.com", d: "Internet speed test that also reports latency, jitter and packet loss, and scores the line for streaming, gaming and video calls.", l: "Running it shares your IP address with Cloudflare", s: "Checked Nov 2026", a: "open", k: "internet speed test latency jitter packet loss" },
        { n: "Human Benchmark", u: "https://humanbenchmark.com", d: "Quick tests of reaction time, memory and aim, each with a chart of how everyone else scored.", l: "Saving your scores needs an account", s: "Checked Nov 2026", a: "optional", k: "reaction time test memory aim trainer brain games" },
        { n: "iNaturalist", u: "https://www.inaturalist.org", d: "Post a photo of a plant, insect or animal and a community of naturalists helps identify it. Your sightings become research data.", l: "Posting needs an account; browsing does not", s: "Checked Nov 2026", a: "optional", k: "identify plant animal insect nature observations citizen science" },
        { n: "Light Pollution Map", u: "https://www.lightpollutionmap.info", d: "World map of night-sky brightness from satellite data, for finding the darkest place within driving distance.", l: "None", s: "Checked Nov 2026", a: "open", k: "dark sky map stargazing light pollution astronomy" },
        { n: "Organic Maps", u: "https://organicmaps.app", d: "Offline maps app built on OpenStreetMap for hiking, cycling and driving, with no ads and no tracking.", l: "A phone and desktop app, not a website; you download each region first", s: "Checked Nov 2026", a: "open", k: "offline maps hiking navigation openstreetmap no tracking" },
        { n: "Radiooooo", u: "https://radiooooo.com", d: "Pick a country and a decade on the map and hear music from that place and time, from 1900 to now.", l: "Some features sit behind sign-up", s: "Checked Nov 2026", a: "optional", k: "music by country and decade radio time machine discover" },
        { n: "SunCalc", u: "https://www.suncalc.org", d: "Pick a place and a date and see where the sun rises, sets and stands at any hour, with the length of the shadow it casts.", l: "None", s: "Checked Nov 2026", a: "open", k: "sun position sunrise sunset shadow length solar map" },
        { n: "The True Size", u: "https://thetruesize.com", d: "Drag one country over another on the map and watch it grow or shrink to its real size.", l: "None", s: "Checked Nov 2026", a: "open", k: "compare country sizes map mercator real size" },
        { n: "USAFacts", u: "https://usafacts.org", d: "US government data on the economy, crime, elections and spending, turned into plain charts with the sources shown.", l: "United States only", s: "Checked Nov 2026", a: "open", k: "government data statistics charts nonpartisan united states" }
      ]
    },
    {
      id: 'nov-2026-entertainment',
      group: 'entertainment',
      name: 'Games, Movies & Streaming',
      icon: '',
      desc: 'November 2026 additions.',
      sites: [
        { n: "Board Game Arena", u: "https://boardgamearena.com", d: "Play more than 1,000 board games in the browser against friends or strangers, live or turn by turn.", l: "Account required", s: "Checked Nov 2026", a: "account", k: "board games online multiplayer browser" },
        { n: "Codenames Online", u: "https://codenames.game", d: "The word-guessing board game in the browser: enter a nickname, start a room and share the link.", l: "Needs a group and a voice call", s: "Checked Nov 2026", a: "open", k: "codenames party game online friends free" },
        { n: "Does the Dog Die", u: "https://www.doesthedogdie.com", d: "Crowdsourced content warnings for movies, TV, books and more. Look up a title before you watch it.", l: "Has ads", s: "Checked Nov 2026", a: "open", k: "trigger warnings movie content warnings spoilers" },
        { n: "Gartic Phone", u: "https://garticphone.com", d: "The telephone game with drawings: one person writes a prompt, the next draws it, the next guesses, and the chain is shown at the end.", l: "Needs a group, ideally on a voice call", s: "Checked Nov 2026", a: "open", k: "drawing party game online friends telephone" },
        { n: "IsThereAnyDeal", u: "https://isthereanydeal.com", d: "Compare a PC game's price across stores and see current discounts in one list.", l: "Alerts and a wishlist need an account", s: "Checked Nov 2026", a: "optional", k: "pc game deals price comparison steam sale tracker" },
        { n: "itch.io", u: "https://itch.io", d: "Indie game marketplace with a large free section, including games that play in the browser.", l: "Quality runs from game-jam prototypes to finished releases", s: "Checked Nov 2026", a: "open", k: "indie games free browser games game jam download" },
        { n: "Line Rider", u: "https://www.linerider.com", d: "Draw a track and watch the sledder ride it. The classic browser toy, still maintained.", l: "None", s: "Checked Nov 2026", a: "open", k: "line rider draw track sandbox game classic" },
        { n: "NFB", u: "https://www.nfb.ca", d: "Documentaries and animated films from the National Film Board of Canada, free to watch in the browser.", l: "None", s: "Checked Nov 2026", a: "open", k: "free documentaries animation canada films streaming legal" },
        { n: "PCGamingWiki", u: "https://www.pcgamingwiki.com", d: "A wiki of fixes and workarounds for PC games: crashes, widescreen, save locations, controller support.", l: "Has ads", s: "Checked Nov 2026", a: "open", k: "pc game fixes troubleshooting widescreen saves wiki" },
        { n: "ProtonDB", u: "https://www.protondb.com", d: "Crowdsourced reports on how well each Windows game runs on Linux and the Steam Deck.", l: "Reports are players' own results", s: "Checked Nov 2026", a: "open", k: "steam deck linux game compatibility proton reports" },
        { n: "Radio Paradise", u: "https://radioparadise.com", d: "Listener-supported radio with no ads, mixed by people rather than an algorithm, in several channels.", l: "None", s: "Checked Nov 2026", a: "open", k: "internet radio no ads curated music stream" },
        { n: "Ruffle", u: "https://ruffle.rs", d: "Open-source Flash Player emulator that brings old Flash games and animations back in a modern browser or on the desktop.", l: "Not every Flash file works yet", s: "Checked Nov 2026", a: "open", k: "flash player emulator play old flash games swf" },
        { n: "Sandspiel", u: "https://sandspiel.club", d: "A falling-sand toy: pour sand, water, lava, plants and fire onto a canvas and watch them react.", l: "None", s: "Checked Nov 2026", a: "open", k: "falling sand game sandbox elements relax" },
        { n: "skribbl.io", u: "https://skribbl.io", d: "Free multiplayer draw-and-guess game. Join a public room or make a private one for friends.", l: "None", s: "Checked Nov 2026", a: "open", k: "drawing guessing game pictionary online friends" },
        { n: "SomaFM", u: "https://somafm.com", d: "More than 40 channels of commercial-free, listener-supported radio, each picked by a person.", l: "None", s: "Checked Nov 2026", a: "open", k: "internet radio commercial free ambient indie stream" },
        { n: "TETR.IO", u: "https://tetr.io", d: "Free online block-stacking game with multiplayer matches and leaderboards.", l: "Needs WebGL", s: "Checked Nov 2026", a: "optional", k: "tetris online multiplayer stacker free" },
        { n: "TimeGuessr", u: "https://timeguessr.com", d: "Guess where and when a historic photo was taken. There is a daily round, random games and multiplayer.", l: "None", s: "Checked Nov 2026", a: "optional", k: "geography history photo guessing game daily" }
      ]
    }
  ];

  CATEGORIES.forEach(function (category) { category.added = ADDED; DATA.push(category); });
})();
