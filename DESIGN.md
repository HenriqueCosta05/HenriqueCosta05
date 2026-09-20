# Design Spec

Concrete tokens and component rules, extracted from the live codebase (not a mood board).

> Status: reflects actual values found in `src/app/globals.css`, `public/manifest.json`, and component `*.styles.ts` files as of this writing. Two color systems currently coexist (see Known inconsistency below) — resolve before adding new components.

## Brand

- Name: Henrique Costa — Front-End Developer Portfolio
- Tone: professional, systems-oriented — "thinks in systems before reaching for a framework" (README); hero copy emphasizes React/Next.js/TypeScript/Node.js, architecture, componentization, accessibility
- Visual tone: clean, light background, navy-blue brand accent, subtle motion (framer-motion / motion) on hover and scroll
- No dark mode implemented (no `prefers-color-scheme` or theme toggle in codebase)

## Color tokens

### CSS custom properties (`src/app/globals.css`)

| Token | Value | Usage |
|---|---|---|
| `--primary` | `#b16cea` | fallback source for `var(--primary, ...)` in card border/text (base/card) |
| `--secondary` | `#ff5e69` | fallback source for `var(--secondary, ...)` (base/card image gradient) |
| `--tertiary` | `#ff8a56` | defined, not currently consumed by any component |
| `--quaternary` | `#ffa84b` | defined, not currently consumed by any component |
| `--background` | `#fff` | page/body and card background |
| `--text` | `#666` | defined, not currently consumed via `var()` (body text hardcoded to `#333` instead) |

### Hardcoded brand gradient (used directly, not via CSS vars)

| Value | Usage |
|---|---|
| `linear-gradient(to right, #1e40af, #1e3a8a, #000000)` | primary CTA buttons, hero headline accent, logo mark, tab active state, card title text-clip, card CTA, card bullet markers |
| `#1e40af` | PWA theme color (`public/manifest.json`), border/glow accents (`rgba(30, 64, 175, ...)`) |

### Neutrals

| Value | Usage |
|---|---|
| `#333` | body text, card title |
| `#666` | card subtitle |
| `#777` | card description |
| `#fff` | text on filled buttons/CTAs, card background |
| `rgba(0,0,0,0.05–0.15)` | card borders/shadows |

### Known inconsistency

`globals.css` defines a purple/coral palette (`--primary: #b16cea`, `--secondary: #ff5e69`) but nearly every rendered brand surface (buttons, hero, logo, tabs, CTAs) hardcodes a navy-blue gradient (`#1e40af → #1e3a8a → #000000`) instead. The PWA `theme_color` (`#1e40af`) confirms navy-blue is the intended brand color. Treat the purple/coral vars as stale/dead tokens — do not extend them; consolidate on the navy-blue gradient when touching this system.

## Typography

| Role | Font | Size | Weight |
|---|---|---|---|
| Font family | Plus Jakarta Sans (`next/font/google`, var `--font-plus-jakarta-sans`) | — | — |
| Hero headline | Plus Jakarta Sans | 3rem / 2.5rem (responsive), up to 70px in places | 700 |
| Section heading | Plus Jakarta Sans | 1.5rem–2rem | 700 |
| Card title | Plus Jakarta Sans | 1.5rem | 700 |
| Body | Plus Jakarta Sans | 1rem | 400–500 |
| Small/meta (subtitle, flags) | Plus Jakarta Sans | 0.85rem–0.95rem | 500 |
| Buttons/CTA | Plus Jakarta Sans | 1.125rem | 600–700 (bold) |

Common weights in use: 400, 500, 600, 700 (no 300/800/900 observed).

## Spacing / radius scale

No formal spacing scale token exists (values are ad hoc px/rem in styled-components: 4px, 8px, 12px, 16px, 20px, 24px seen repeatedly).

Border radius in use: `2px`, `4px`, `6px`, `8px`, `12px`, `16px`, `20px`, `50%` (avatars/dots). `8px`–`16px` is the dominant range for cards/buttons/tags.

## Component specs

### Button (`src/components/base/button`)

- Structure: outer `ButtonContainer` (navy gradient background, fixed 60px height) with an absolutely-positioned `StyledMotionButton` (solid black, white bold text) layered on top — a "shift on hover" two-layer button effect via framer-motion.
- Do: keep the two-layer container/button structure so hover motion continues to reveal the gradient edge.
- Don't: flatten to a single element — it removes the signature hover reveal.

### Card (`src/components/base/card`)

- Variants: `$orientation` prop — `horizontal` (row) or `vertical` (column, default).
- States: default, hover (lift + scale + shadow + light-sweep `::before` animation), active (smaller lift).
- Do: use the navy gradient (`#1e40af → #1e3a8a → #000000`) for image overlay, CTA, hover-filled tags, and title text-clip so cards read as part of the same brand system as buttons/hero.
- Don't: introduce the purple/coral CSS vars here — they're the stale palette (see Known inconsistency).

### Tabs (`src/components/base/tab`)

- Active tab: navy gradient background/border-image, `!important`-forced (overriding a base/library style).
- Do: keep active/inactive contrast high — inactive tabs should stay neutral so the gradient reads as clearly "selected."

### Hero / Logo (`src/components/layouts/hero`, `src/components/templates/logo`)

- Do: use the same navy gradient as buttons/cards for headline accent and logo mark — this is the strongest brand-recognition surface on the page.
- Don't: apply the purple/coral vars here even though they're defined globally — they are not part of the live brand.
