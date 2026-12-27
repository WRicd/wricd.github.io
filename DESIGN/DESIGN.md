# Lab Monograph — Design System Specification

**Direction:** Direction A (`Lab Monograph` — Academic Research Monograph & Systems Portfolio)
**Primary Language:** English (`/`), with 1:1 Chinese counterpart (`/zh/`)
**Theme Mode:** Follows visitor OS `prefers-color-scheme` by default, with persistent manual `Light` / `Dark` (`亮色` / `暗色`) toggle (`localStorage.theme`)

## 1. Design Intent & Audience

Built for two readers under strict time budgets:
1. **CS/AI PhD Advisors (2–3 min):** Assess problem selection, experimental rigor, leakage/ablation awareness, honest limitations, and research manuscripts.
2. **ML / Systems / Game Engineering Interviewers (30 sec):** Verify quantitative outcomes, stack fit, deployment scale, module ownership, and accessible code/demo artifacts.

Visual references: academic research lab homepages (Stanford NLP / MIT CSAIL monographs) and Distill.pub technical essays. Zero gradients, zero glassmorphism, zero glow effects, zero decorative kickers, zero AI-generated illustrations, and a single cobalt accent color.

## 2. Color Tokens (Single Accent)

| Token | Light (`E-Ink Natural Paper`) | Dark (`Evening Reading Slate`) | Role |
| :--- | :--- | :--- | :--- |
| `--bg` | `#f4f5f0` | `#121417` | Low-glare primary document ground (cuts peak blue luminance for sustained reading) |
| `--surface` | `#eaede5` | `#191d22` | Subtle inset surface for controls, code blocks, and figure frames |
| `--figure-mat` | `#fbfcf9` | `#f2f0ea` | Neutral paper mat keeping transparent/light-ground empirical plots legible in both themes |
| `--ink` | `#181c20` | `#e8e6e1` | Primary reading ink (WCAG AAA contrast, 15.1:1 in Light) |
| `--muted` | `#4b545e` | `#9ca3af` | Secondary metadata, limitations, captions (WCAG AA ≥ 6.4:1) |
| `--rule` | `#d4d9cf` | `#2a3038` | 1px section and entry hairline dividers |
| `--rule-strong` | `#181c20` | `#cbd5e1` | Primary masthead rule |
| `--accent` | `#1e40af` | `#7aa2f7` | Sole chromatic accent: interactive links, active focus, and metric callouts |
| `--accent-soft` | `#dfe6f5` | `#1d283a` | Quantitative highlight chip background |

## 3. Typography (Self-Hosted WOFF2, Zero External CDN)

- **Headings & Paper Titles (`--font-serif`):** `Source Serif 4` (weights 400, 600, italic), paired with full-coverage Chinese scholarly serif fallbacks (`Source Han Serif SC` / `Noto Serif SC` / `Songti SC`, falling back cleanly to `Source Han Sans SC` / `Microsoft YaHei UI` on bare Windows machines without CJK serif).
- **Running Prose & Controls (`--font-sans`):** `IBM Plex Sans` (weights 400, 500, 600) with `SF Pro Text` / `SF Pro` for extended math/Greek symbols, paired with full-coverage CJK sans (`Source Han Sans SC` / `思源黑体` / `Noto Sans SC` / `Microsoft YaHei UI`, placing `PingFang SC` last so incomplete third-party Windows web-font subsets never cause missing-glyph fallback).
- **Metrics, Splits, Stack & Action Links (`--font-mono`):** `IBM Plex Mono` (`font-variant-numeric: tabular-nums`, weights 400, 500, 600).

### Type Scale
- `h1` (Masthead / Report Title): `clamp(2rem, 3.5vw, 2.6rem)` (`32–41.6px`), weight `600`, `line-height: 1.18`, `text-wrap: balance`.
- `h2` (Section Rail / Major Section): `1.45rem` (`23.2px`), weight `600`, `line-height: 1.26`.
- `h3` (Project Entry Title): `1.14rem` (`18.24px`), weight `600`, `line-height: 1.35`.
- `body` (Prose): `1rem` (`16px`), weight `400`, `line-height: 1.62` (`1.66` in dark mode), measure capped at `68ch`.
- `meta / mono` (Stack, Dates, Links, Captions): `0.8125rem–0.875rem` (`13–14px`), never below `12.5px`.

## 4. Layout & Information Hierarchy

- **Container:** `max-width: 980px`, `24px` horizontal padding.
- **Homepage Asymmetric Monograph Grid:** `180px` left section rail + `1fr` primary column (`32px` gap), collapsing cleanly to a single column below `780px`.
- **Three Distinct Project Tiers (`Research → Interaction → Systems`):**
  1. **Research (`ShieldRL`, `AD-TabFusion`, `TS2R`):** Full-width monograph entries (`1fr + 248px` empirical figure column) with shortened primary title, one-line muted subtitle, a two-sentence problem/protocol + outcome summary (capping result highlights at `<= 2` per entry, never highlighting input/asset scale), stack line, and `[Code] / [Report]` links. Detailed methods and limitations live on each report page.
  2. **Interaction (`UNDELIVERED`, `Aftermath`):** Direct portfolio evidence for `Human-Computer Interaction`, pairing asymmetric archive verification and playable 3D spatial mechanics (`1fr + 224px` preview column).
  3. **Systems (`DeedScape`, `Academic Dandelion`, `Vidi`):** Compact horizontal system entries (`1fr + 188px` preview column) covering data provenance pipelines, instanced WebGL rendering, institutional graph search, and zero-dependency Rust 3D generation.
- **Interactive Mechanism Budget:** Zero interactive widgets on the homepage (`LCP < 2.5s`, static scan first). Each project technical report page may embed at most **one** lightweight (`< 30 KB`), dependency-free interactive inspector homologous to that project's actual source code, always accompanied by equivalent static figures and prose so text-only readers miss zero arguments.
