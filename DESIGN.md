# Design Brief

## Direction

Bold Editorial Adventure — asymmetric magazine-style travel website blending Monocle editorial sophistication with REI outdoor credibility and A24 cinematic production values.

## Tone

Professional travel-writer editorial (National Geographic style) with high-contrast visual drama — refusing the centered-grid convention entirely in favor of asymmetric spreads, bleeding typography, and overlapping compositions.

## Differentiation

Text deliberately bleeds across left/right composition boundaries; alternating timelines replace accordions; full-screen mega menus replace dropdowns; custom cursor morphs on interaction; GSAP reveals choreograph every scroll.

## Color Palette

| Token        | OKLCH       | Role                           |
| ------------ | ----------- | ------------------------------ |
| primary      | 0.55 0.24 28  | Orange action + urgency        |
| secondary    | 0.33 0.28 259 | Navy authority + structure     |
| background   | 0.99 0 0      | White breathing room           |
| card         | 1.0 0 0       | Elevated content surfaces      |
| muted        | 0.92 0.01 0   | Subtle backgrounds             |
| accent       | 0.60 0.29 71  | Gold prices + editorial marks  |

## Typography

- Display: Space Grotesk (80–200px hero, section titles, massive numerals)
- Body: General Sans (UI labels, descriptions, body copy)
- Mono: JetBrains Mono (prices, coordinates, data)
- Scale: hero `text-8xl`, h2 `text-6xl`, label `text-xs tracking-widest`, body `text-base`

## Elevation & Depth

Editorial layering via surfaces, borders, and compositing — not shadows alone. Cards sit on white or navy; sections alternate background color; left/right panels create false depth via offset composition.

## Structural Zones

| Zone              | Background      | Border                 | Notes                                 |
| ----------------- | --------------- | ---------------------- | ------------------------------------- |
| Header/Nav        | Navy            | Orange bottom border   | Sticky or full-screen takeover mode   |
| Hero              | White (L) + WebGL (R) | —                  | 35% text / 65% Three.js asymmetric    |
| Trek Strips       | White/Navy alt  | Orange left bar        | Horizontal 200px strips, not cards    |
| Section headings  | Match section   | —                      | Bebas Neue oversized, orange accent   |
| Footer            | Navy            | Orange top border      | Typographic wall, oversized display   |

## Spacing & Rhythm

Asymmetric spacing reinforces editorial rhythm — hero sections breathe (120px+ gaps), trek strips pack tightly (8px bottom margin), sections separated by 80–200px full-bleed background shifts rather than whitespace alone.

## Component Patterns

- Buttons: Sharp corners (0 radius), orange primary, navy secondary, white text
- Cards: 1px border, white or navy background, no shadow (or `shadow-subtle`), full-bleed images
- Trek entries: Left image full-bleed, right 60% content on white/navy, 4px orange left bar animates on hover
- Badges: Orange or navy pill, white text, JetBrains Mono 10px
- Timeline: Center axis 2px solid border, alternating left/right cards, day bubble as orange circle

## Motion

- Entrance: GSAP SplitText char clip-reveal from below, 0.02s stagger, `power4.out`
- Hover: GSAP Flip full background color swap (white ↔ orange), left bar expands 100% width
- Scroll: GSAP ScrollTrigger stagger reveals — odd timelines from left, even from right; parallax on hero image
- Decorative: Custom cursor outer ring expands + fills on hover (80px, slow spin on image hover)

## Constraints

- Never use centered layouts or standard grids — asymmetry is the default
- No dropdown menus — full-screen takeovers only
- No generic placeholder colors; use orange + navy + white exclusively
- All typography is Bebas Neue, General Sans, or JetBrains Mono — no fallback system fonts visible
- Mobile is a completely separate dark-navy product (NOT responsive desktop)
- Desktop hover states required; mobile has no hover (touch-only swipe + tap)

## Signature Detail

Hero text bleeds across the left/right boundary — trek name continues from white panel into the WebGL image, deliberately breaking the compositional edge to create visual impact and reject the standard centered hierarchy.
