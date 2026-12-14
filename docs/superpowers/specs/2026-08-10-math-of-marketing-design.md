# Math of Marketing - Report Site Design

**Date:** 2026-08-10
**Status:** Approved (wireframe phase)
**Research framework:** `MoM - Interview Framework (1).pdf` - 7 interview sections
**Brand palette source:** https://www.mathofmarketing.org (Project Worldwide)

## Goal

A standalone one-page research-report site - **"The Math of Marketing: How Modern CMOs Measure What Matters"** - where readers read the report in-page and download it as Markdown (.md) or PDF (print). Dummy data stands in for real findings so layout and design can be reviewed before the Astro build.

## Approach

1. High-fidelity static wireframe (`wireframe/`) - plain HTML + CSS, no build step. This is the visual spec.
2. Review checkpoint with the user.
3. Astro static build in `report/` - components + Markdown content collections, .md generated at build, print-to-PDF styles, static export.

## Palette (from mathofmarketing.org)

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#000000` | Page background |
| `--panel` | `#0c0c0c` | Raised cards / chart tracks |
| `--panel-2` | `#1e1e1e` | Hover / deeper panels |
| `--red` | `#d1353c` | Primary accent - stat numerals, kickers, bars |
| `--red-deep` | `#931a1f` | Secondary accents, chart shadows |
| `--text` | `#ffffff` | Headlines / body emphasis |
| `--muted` | `#cfcfcf` | Body text |
| `--dim` | `#8a8a8a` | Labels, captions |
| `--line` | `#525252` | Hairlines, borders |
| `--line-faint` | `#2a2a2a` | Subtle dividers |

## Type

- **Anton** - display headlines, chapter numbers, big stat numerals (condensed, uppercase)
- **Urbanist** (500/700/900) - section kickers, UI labels, stat callout labels
- **Inter** (400/600/700) - body copy, small text
- **Libre Caslon Text (italic)** - pull quotes, editorial subtitle
- Google Fonts via link tags; system fallbacks.

## Page structure (top to bottom)

1. **Sticky utility bar** - wordmark `MATH OF MARKETING / 26` left; right: reading time, Download .md, Download PDF (print). Background `#0c0c0c` with hairline.
2. **Hero** - kicker `A RESEARCH REPORT / 2026`; Anton display title `THE MATH OF MARKETING` (red accent word); Libre Caslon italic subtitle; meta row (30 interviews / 7 chapters / 12 min read / May-Aug 2026). Four hero stat cards with red Anton numerals: 62% growth engine, 43% data-driven decisions, 58% spend data in spreadsheets, 2.3x value from MMM.
3. **Intro - Why we asked** - editorial paragraph on measurement pressure, art-vs-math tension, the 7-section framework, dummy-data note.
4. **Chapters 1-7** - each: Urbanist kicker `CHAPTER 0X / <section>`; Anton headline finding; body paragraph; 2-3 stat callouts; inline SVG chart; Libre Caslon italic quote.
5. **Key takeaways** - 6 numbered synthesis points.
6. **Methodology** - 30 senior marketing leaders; segment split chart (40% CMO / 35% VP Marketing / 25% Head of Growth); 45-min remote semi-structured interviews, May-Aug 2026; 7-section framework; dummy-data disclaimer.
7. **Footer** - wordmark, download buttons, credit, copyright, back-to-top.

## Chapter content map (dummy data)

| # | Section (framework) | Finding | Stats | Chart |
|---|---|---|---|---|
| 1 | Role & Business Context | Growth engine, not cost center | 62% growth engine / 38% cost center | 62/38 split bar |
| 2 | Philosophy of Math of Marketing | A shared language, not a scoreboard | 43% data / 57% intuition | 43/57 split bar |
| 3 | Customer Journey | Five stages, two moments of truth | - | 5-stage journey strip; channel-mix bars (search 28, paid social 22, email 18, events 12, content 11, outbound 9) |
| 4 | Funnel & Metrics | Five metrics everyone obsesses over | - | Ranked metric bars (pipeline revenue 78, MQLs 64, CAC 61, win rate 55, retention 49); removed vanity list |
| 5 | Measurement & Attribution | A mosaic, not a single source of truth | 2.3x MMM value | Attribution split (multi-touch 46, first-touch 31, MMM 23) |
| 6 | Tools, Data & Experimentation | The stack is collapsing into fewer, bigger platforms | 9 avg tools (down from 13); 58% spend data in spreadsheets; 37% statistically rigorous experiments | Tool-count bars; stat cards |
| 7 | The Future | From reporting to recommendation | 71% expect AI to shift measurement | 3-yr expectations stat strip |

## Charts

Hand-rolled inline SVG / CSS bars - no chart library. Red accent on `#0c0c0c` tracks, values set in Anton.

## Downloads

- **.md**: `math-of-marketing.md` - full report in Markdown. Wireframe: static file with download attribute. Astro: generated at build time into `dist/`.
- **PDF**: `window.print()` + `@media print` stylesheet (expand panels, hide chrome, page margins).

## Files

```
docs/superpowers/specs/2026-08-10-math-of-marketing-design.md
wireframe/
  index.html
  css/wireframe.css
  js/report.js
  math-of-marketing.md
report/  (Astro, later)
```
