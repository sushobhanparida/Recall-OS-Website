# RecallOS site — UI & copy consistency pass

Branch `sushobhanparida/recallos-web` (PR #1). Baseline head `afb9760`.
Scope: `index.html`, `/vs/*`, `/use-cases/*`, `privacy.html`, `terms.html`, `thanks.html`,
`404.html`, `content-pages.css`, `hero-brand*.css`, and the text the Framer scripts
inject or replace after load.

## Skills loaded

| Skill | Status |
|---|---|
| `frontend-design` (Vercel/Anthropic frontend-design) | loaded and applied |
| `design:accessibility-review` (WCAG 2.1 AA checklist) | loaded and applied |
| `design:ux-copy` | loaded and applied |
| `leonxlnx/taste-skill` | **not installed in this environment** — not available to load |
| "UI Skills used in the Fabric study" | **not installed in this environment** — no such skill or plugin is present |

Installed plugins on this host are `figma@claude-plugins-official` and `ponytail@ponytail`
only; the `design` and `frontend-design` skills above come from the bundled skill set.
Where `frontend-design` advice conflicted with the existing design (it discourages
ALL-CAPS eyebrows and `01 / 02 / 03` markers), the owner's "consistency pass, not a
redesign" rule won and the existing devices were kept.

## Verification method

Chrome headless driven over CDP (`.artifacts/ui-pass/cdp.js`), every page rendered at
1440 / 768 / 390 px, **after** the Framer hydration scripts had run (4.5 s settle), before
and after the change. Checks: document overflow, broken images, missing `alt`, tap-target
height, JSON-LD parse, rendered `document.title`, rendered nav/footer item lists, heading
order, and a computed-contrast sweep of every leaf text node.

## Inconsistencies found and fixed

| # | Page(s) | What was wrong | Fix |
|---|---|---|---|
| 1 | `index.html` | Rendered `document.title` was `RecallOS` — Framer overwrites the `<title>` during hydration, so the indexed title never survived to the DOM. | `sync()` re-asserts `AI Screenshot Organizer and Search \| RecallOS`. |
| 2 | `index.html` | `<form id="waitlist-form">` loses its `id` during Framer hydration, so **every** `/#waitlist-form` CTA on all 10 content pages landed on the homepage without scrolling to the form. | `sync()` restores the `id`; the anchor-restore list now includes `#waitlist-form`. Verified: `/#waitlist-form` now scrolls the form to `top = 0`. |
| 3 | all content pages | Footer carried only Home / Privacy Policy / Terms, while the homepage footer had Compare apps / Use cases / Privacy Policy / Terms / X/Twitter / Contact. `thanks.html` had only X/Twitter / Contact. | One footer item list, order and labels on every page: Home · Compare apps · Use cases · Privacy Policy · Terms · X/Twitter · Contact (homepage omits its own Home link). |
| 4 | `index.html` | Three different content column widths: second-brain `960px`, compare `1280px`, content pages `1080px`. | Both homepage custom sections set to `min(1080px, 100%)`, matching every content page. Compare table `min-width` reduced `1260 → 1040` and cell padding `19/14 → 16/12` so the full matrix still fits without a desktop scrollbar. |
| 5 | `index.html` | Eyebrow type differed from content pages: `13px / .12em` vs `12px / .16em`. | Homepage eyebrow set to `12px / .16em`. |
| 6 | `index.html` | Link accent `#c4b5fd` in the compare footer links vs the site accent `#a78bfa`. | Unified to `#a78bfa`. |
| 7 | `index.html` | Footer link grey `#9e9e9e` vs content-page footer grey `#aaa`. | Unified to `#aaa`. |
| 8 | `index.html`, `content-pages.css` | Surface radii were `12 / 14 / 16px` across FAQ rows, table wrapper, use-case tiles and cards. | All large surfaces on `16px`; buttons and pills stay on `8px`. |
| 9 | `index.html` | Grid gaps `12 / 14px` against the site's `16 / 24 / 32` rhythm. | All second-brain grids on `16px`. |
| 10 | all content pages | FAQ was a second component: static `h3 + p` blocks with a top rule, while the homepage FAQ is a `<details>` accordion. Owner rule: one FAQ component only. | Content-page FAQs converted to `<details class="faq-item">` accordions with the same summary row, `+`→`×` chevron, radius, focus ring and reduced-motion handling. JSON-LD `FAQPage` text unchanged and still matches. |
| 11 | all content pages | FAQ section heading read "Common questions"; the homepage says "Frequently asked questions". | All pages now say "Frequently asked questions". |
| 12 | `/vs/*` | Four pages, three different eyebrows: SCREENSHOT SEARCH COMPARISON / SAVED CONTENT COMPARISON / SCREENSHOT ORGANIZER COMPARISON ×2. | All four read "PRODUCT COMPARISON". |
| 13 | all content pages, `404.html` | The same destination carried up to five different link labels (`/use-cases/trips/` was "Plan trips", "Organize trip screenshots", "Keep trip screenshots together", "Plan trips from screenshots", "Trip screenshots"). 20 labels affected. | One canonical label per destination, matching the homepage: Organize screenshots · Plan trips · Remember products · RecallOS vs *X* · Compare apps · Use cases. |
| 14 | all content pages, `404.html` | Related-section heading was one of "Explore related pages" / "More ways to organize screenshots" / "Explore specific screenshot tasks" / "Explore RecallOS". | All read "Explore related pages". |
| 15 | `index.html` | Feature named "Smart Stacks" on one card; the FAQ, the matrix and every `/vs/` page call them **Stacks**. | Card title is now "Stacks". |
| 16 | `index.html` | `&` used in matrix cells ("notes, tasks & reminders") while all prose uses "and". | "and" everywhere. |
| 17 | `index.html`, `/vs/*`, `/use-cases/*` | Serial comma used on content pages but dropped on the homepage and in seven meta descriptions. | Oxford comma throughout. |
| 18 | `index.html` | Homepage matrix said Pool holds "Screenshots and images"; `/vs/pool/` says "screenshots, photos, and videos". | Matrix aligned to the repo's own more specific statement on `/vs/pool/`. |
| 19 | `index.html` | Hero note said "Now in private beta." while every content page, the FAQ and the matrix say private beta **on Android**. | "Now in private beta on Android. Join the waitlist for early access." |
| 20 | `index.html` | The four reserved product-visual slots were inconsistent: the hero slot had no label and a different caption form ("RecallOS product screenshot to be added") from the three stage slots ("<thing> visual to be added"); stage labels used `.12em` tracking against the eyebrow's `.16em`. | Slots left reserved and empty as required. All four now share one structure (label + caption), one caption string "Visual to be added", and `.16em` tracking. |
| 21 | `index.html` | `<div class="rsb-stage" aria-label="…">` — a bare `div` with `aria-label` is ignored by assistive tech. | `role="group"` added, label rewritten to describe the reserved slots. |
| 22 | `thanks.html` | Two conflicting `<meta name="robots">` tags (`noindex` and `noindex,follow`). | One tag, `noindex,follow`. |
| 23 | `thanks.html` | `og:title` / `twitter:title` were just "RecallOS" while `<title>` is "You're on the waitlist \| RecallOS"; the description was a stale, unpunctuated run-on; OG/Twitter images pointed at a `framerusercontent.com` asset instead of the site's own `og-image.png`. | Titles, description and both images aligned with the page and the rest of the site. |
| 24 | `thanks.html` | **Confetti used lime green `#cbe81a`** — green is not a brand colour. | Replaced with `#a78bfa` (brand purple tint). No other green anywhere on the site (verified by computed-colour sweep). |
| 25 | `thanks.html` | `h1` rendered in Inter; every other `h1` on the site is Mango Grotesque. | New shared `hero-brand-display.css` carries the display face; `thanks.html` loads it. |
| 26 | all pages | WCAG 2.5.5 tap targets: header nav, footer nav, breadcrumbs, compare-guide links and homepage use-case tiles rendered 16–19 px tall. | 44 px minimum on every nav, footer and tile link, in shared CSS. Verified: **no link under 24 px remains** on the homepage, `/vs/*`, `/use-cases/*`, `404` or `thanks`. |
| 27 | `content-pages.css` | Only `a:focus-visible` had a focus ring; `summary` had none. | `summary:focus-visible` added, plus `.recallos-footer-link` and second-brain links on the homepage. Verified: `2px solid rgb(167,139,250)`. |
| 28 | `content-pages.css` | Comparison tables on `/vs/*` had no container frame, unlike the homepage matrix. | `16px` radius + `1px` border wrapper on desktop, removed at ≤700 px where the table becomes cards. |
| 29 | `content-pages.css` | FAQ chevron animated under `prefers-reduced-motion: reduce`. | Transition disabled alongside `.button`. |

## Left unfixed (and why)

| Item | Why |
|---|---|
| Homepage and `thanks.html` have **no header nav or logo**; the ten content pages do. | Adding a header to the Framer-exported hero is a structural change, not a consistency edit. Flagged as a question below. |
| Homepage `h2` renders at 60 px (forced by `hero-brand.css`'s `h2 { font-size: clamp(40px,5vw,60px) !important }`); content-page `h2` is `clamp(30px,4vw,48px)`. The same `!important` also overrides three purpose-written per-section sizes on the homepage (FAQ 42 px, second-brain 36 px, compare 48 px). | Changing the display scale is a redesign of the established brand treatment. Question below. |
| Homepage/`thanks.html` have **no skip link**; content pages do. | Needs CSS that `content-pages.css` does not reach on Framer pages. Low-risk follow-up, not attempted here to avoid restyling the export. |
| Inline `mailto:` links in `privacy.html` / `terms.html` render 17 px tall. | They are inline links inside a paragraph — explicitly exempt under WCAG 2.5.8; enlarging them would break the text flow. |
| `404.html` has no OG/Twitter tags, unlike every other page. | It is `noindex`; adding share metadata to a 404 has no value. |
| The `recallos-compare` section is left-aligned while the second-brain section above it is centred. | Both now share the 1080 px column; the alignment difference is an intentional reading rhythm, and changing it is a layout decision for the owner. |
| The four product-visual slots are still empty. | Owner rule: reserved for the owner's Figma designs. Slots were made consistent, not filled. |

## Questions for the owner

1. **Header nav on the homepage.** The homepage and `thanks.html` show no logo or nav; the other ten pages show RecallOS · Compare · Use cases · Join waitlist. Should the Framer hero gain a matching header, or should the content pages drop theirs?
2. **One display scale.** `hero-brand.css` forces every `h2` on the homepage to 60 px with `!important`, flattening the FAQ (42 px), second-brain (36 px) and compare (48 px) sizes that the CSS asks for, and sitting 12 px above the content pages' 48 px. Do you want one site-wide `h2` scale, or is the 60 px homepage treatment deliberate?
3. **Pool's scope.** The homepage matrix and `/vs/pool/` disagreed on what Pool stores; I aligned the matrix to `/vs/pool/` ("Screenshots, photos, and videos"). Confirm that is the description you want in both places.
4. **Private-beta statement on the hero.** The hero now shows the badge "NOW IN PRIVATE BETA" *and* the note "Now in private beta on Android…" directly under the form. That repeats the claim twice within 150 px. Do you want the badge or the note, rather than both?
5. **Visual-slot captions.** All four slots now read "Visual to be added" under their label (RECALLOS APP / 01 SAVE / 02 ORGANIZE / 03 FIND). This is visible placeholder text in production — confirm it should stay until the Figma designs land.

## After screenshots

All under `.artifacts/ui-pass/` (git-excluded):

- `after-home-desktop-1440.png`, `after-home-tablet-768.png`, `after-home-mobile-390.png`
- `after-vs-pool-desktop-1440.png`, `after-vs-pool-mobile-390.png`
- `after-usecase-trips-desktop-1440.png`, `after-usecase-trips-mobile-390.png`
- `after-privacy-desktop-1440.png`, `after-privacy-mobile-390.png`
- `after-404-desktop-1440.png`, `after-thanks-desktop-1440.png`

Raw before/after probe data: `.artifacts/ui-pass/audit-before.json`, `audit-final.json`.

## Final verification results

- No horizontal document overflow on any of the 12 pages at 1440 / 768 / 390.
- No broken images; no `<img>` missing `alt`.
- All JSON-LD blocks parse; FAQ and breadcrumb text matches the visible copy.
- Rendered `document.title` correct on all 12 pages after hydration.
- Rendered nav and footer item lists identical across the ten content pages.
- FAQ accordions open on the homepage and on every content page.
- Visible focus ring (`2px #a78bfa`) on links and `summary`.
- Computed-contrast sweep: no text below its WCAG AA threshold.
- No link under 24 px tall outside the two exempt inline `mailto:` links.
- `git diff --check` clean.
