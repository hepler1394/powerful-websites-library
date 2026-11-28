# Powerful Websites

A searchable, installable directory of useful websites and browser tools across AI, design, development, learning, privacy, files, money, entertainment and more. Every entry has a plain description, its real limits, and a direct link. Nothing is sponsored and nothing is ranked by payment.

![Powerful Websites homepage](assets/hero.png)

**Live:** [www.ntkwebsites.com](https://www.ntkwebsites.com)

## What it does

- Full-catalog search with categories and quick search chips.
- **No login filter.** Every site is marked No login, Login optional, or Account required. One switch hides everything that makes you sign up first. Link to it with `/?login=none`.
- Limits shown on every card, and descriptions shown in full.
- **Counts and dates are computed.** The number of sites, the "updated" date, the "every link checked" date and the list of new sites (`/?view=new`) all come from the data files. Nothing on a page types a number or a month by hand.
- Saved links stay in `localStorage`. No account, no sync, no tracking profile.
- Dark interface, phone layout, reduced-motion mode, a Motion on/off control.
- Installable PWA with offline support.
- Secondary pages on the same design system: a YouTube and console modding hub, in-browser site tools, an FAQ, and a safety guide for pop-ups, ad blocking and VPNs.

## November 2026 update

- Every link was fetched again with `tools/check-links.mjs`, and everything that did not answer cleanly was loaded in a browser. 31 entries came out: 29 dead ones (parked and seized domains, sites now redirecting to ad networks, products their owners shut down such as Opal, Arc and Gitpod Classic, and a repository address that never existed) and two duplicates. 16 more were moved to their current address. A second full pass on November 28 found no dead links.
- `data-extra-17.js` adds 66 sites, each opened and described from what the page showed: FilePizza, LocalSend, drawDB, Datasette Lite, Wavacity, Zotero, IMSLP, Kiwix, NandGame, Blacklight, Ente Auth, Spliit, NFB, itch.io, SomaFM and more.
- Entries named after a model version that has since been replaced (Claude 3.7 Sonnet, Gemini 2.0 Flash, Runway Gen-3 and others) are now listed by product.
- `catalog-audit.js` follows moves to the end. A site moved in one audit and rewritten or moved again in a later one now gets the later change; before, the October rewrites of ten moved entries never applied.
- The tools page lost two tools that had stopped working: the media downloader (its API was withdrawn) and the emoji picker (its data had been emptied).
- The FAQ and safety guide were rewritten to describe the site as it is now, and their figures were checked against each vendor's own page.

## Earlier audits

- **October 2026.** 14 sites removed, 12 moved, 171 added in `data-extra-15.js`. The two catch-all shelves were merged into their real topics, superlative copy was rewritten, and the tools, FAQ and safety pages moved onto the directory's design system.
- **September 2026.** 84 sites removed for shutting down, losing their domain, or being hijacked; 82 moved. `access-map.js` records whether each site needs a login. `data-extra-14.js` added 90 free sites.

## Adding sites

1. Add a new `data-extra-N.js` with one category per filing group (`group:` picks the shelf). Give every site `n`, `u`, `d`, `l`, `a` (open / optional / account) and `k` search keywords, and give the batch an `added: 'YYYY-MM-DD'` date the way `data-extra-17.js` does. That date is what moves "Updated" on the page and fills the new-sites list.
2. Open each URL before you commit it, and write the description from what you saw.
3. Load the file in `index.html` and list it in `sw.js`.
4. Run `npm run check`.

## Checking links

```
node tools/check-links.mjs --out=report.json     # fetch every outbound link, about five minutes
node tools/check-links.mjs --stamp               # the same, then record today's date in catalog-checked.js
```

A 403 or 429 usually means a bot wall, and a 200 can be a parked domain, so load anything doubtful in a browser before touching the data. Removals and moves go in `catalog-audit.js`, in a new dated block. `catalog-checked.js` holds the one date the pages print as "every link checked"; `--stamp` writes it.

## Checks

`npm run check` runs `tools/check-site.mjs`: every file a page loads exists, the service worker caches what `index.html` loads, every catalog entry is complete, no page states a count or a date by hand, and no emoji or symbol-as-icon has crept back in. `npm run catalog` prints the totals per shelf.

## Tech

Static HTML, CSS and JavaScript, no build step. Service worker for offline use. Deployed on Vercel.
