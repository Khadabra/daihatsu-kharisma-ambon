# DESIGN.md: Daihatsu Kharisma Sentosa Ambon

## Design Direction (Synthesized from `VoltAgent/awesome-design-md` Automotive Principles)

Adapted specifically for **PT Kharisma Sentosa Daihatsu Ambon** without cloning any other brand:
- **From BMW Corporate:** Measured light canvas (`#FFFFFF`, `#F7F7F7`), dark corporate automotive stage (`#181C22`), single engineered typeface family with disciplined weight pairing, and clean 4-column model lineup grid.
- **From Ferrari Editorial:** Extreme restraint on brand red (`#D4002A`) so red carries voltage only on primary CTAs, active indicators, and official brand marks, never scattered across every heading, badge, or index number.
- **From Tesla Subtraction:** Quiet, unembellished UI, generous `8px`-ladder whitespace, calm `4px` sharp rectangles, minimal gradients, and crisp `300ms` transitions.

Active filter: `antislop active: during (session override)`.

## Core Color Tokens

| Token | Value | Role |
|---|---|---|
| `--bg` | `#FFFFFF` | Primary crisp gallery canvas. |
| `--surface-soft` | `#F7F7F7` | Quiet secondary section band. |
| `--surface-card` | `#FAFAFA` | Subtle structured panel surface. |
| `--dark` | `#181C22` | Corporate automotive dark stage (hero band, location strip). |
| `--dark-deep` | `#111317` | Footer anchor. |
| `--ink` | `#1A1A1A` | Primary headings and model names (17.4:1 on white, AAA). |
| `--ink-body` | `#3C3C3C` | Body prose (10.9:1 on white, AAA). |
| `--ink-muted` | `#5C626B` | Secondary captions, prices, indices (6.1:1 on white, AA+). |
| `--dark-ink` | `#F5F6F8` | Primary text on `#181C22` dark stage (>15:1, AAA). |
| `--dark-muted` | `#C2C8D2` | Secondary text on `#181C22` dark stage (>10:1, AAA). |
| `--hairline` | `#E6E6E6` | Structural light divider. |
| `--hairline-strong` | `#CCCCCC` | Input & outline button border. |
| `--accent` | `#D4002A` | Daihatsu Crimson voltage: primary CTAs, active tab/nav line, brand marks only (5.38:1 with white text, AA). |
| `--accent-hover` | `#AD0022` | Primary CTA hover state. |
| `--wa` | `#0F7A40` | Direct WhatsApp links only (5.41:1 with white text, AA). |

## Typography (Unified Single-Family Discipline)

- **Typeface:** `Manrope` (weights `400`, `500`, `600`, `700`) with fallback `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- **Weight Restraint:** `600–700` for headings, `500` for nav items & buttons, `400` for body copy and metadata. No `800–900` bombastic shouting.
- **Numbers:** `font-variant-numeric: tabular-nums` on OTR prices, hours, phone numbers, and comparison specs.

## Spacing Ladder (8px Base) & Geometry

- Scale: `4px, 8px, 16px, 24px, 32px, 48px, 64px, 96px`.
- Border Radius: `--r-sm: 2px`, `--r-md: 4px` (buttons, inputs, panels), `--r-lg: 8px` (modals, floating overlays).
- Transitions: calm `280ms–300ms` easing (`cubic-bezier(0.22, 1, 0.36, 1)`).
- Elevations: flat hairline structure by default; shadows strictly on scrolled header, right quick rail, dropdowns, modals, and FAQ panel.

## Studio Media Rule (Zero Cutout Halos)

Untouched white-background Daihatsu studio PNGs (`assets/cars/*.png`) MUST always sit on `#FFFFFF` or clean light-platinum studio horizons (`#ECEEEF` -> `#FFFFFF`), or inside crisp white studio pedestal frames on dark stages, never aggressively thresholded onto dark gradients.
