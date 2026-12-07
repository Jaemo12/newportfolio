# Design

Recorded from the built site (Nov 2026). Product truth lives in [PRODUCT.md](PRODUCT.md).

## World: bold editorial, lit by one neon sign

A printed-poster feel: huge condensed headlines, full-color fields that change as you scroll, and the neon "Code Sleep / Repeat" sign as the opening moment. The page is a story, not a menu.

## Color

Tokens in `app/globals.css` and named colors in `tailwind.config.ts` (use named colors such as `bg-ink` or `text-bone/70` when you need an opacity; Tailwind cannot apply opacity to `var()`).

| Role | Name | Value |
|---|---|---|
| Dark field | `ink` | `#0b0b0d` |
| Light field | `bone` | `#f1eee6` |
| Secondary text on bone | `bone-dim` | `#5d5a52` |
| Secondary text on ink | `paper-dim` | `#a9a59b` |
| Signal (actions, highlights, the orange field) | `signal`, `signal-soft` | `#ff4d1a`, `#ff7a4d` |

Fields alternate: ink (hero, work, projects, art, socials), bone (about, services), signal (the AI act of the story, and contact). Text on a field is always ink or bone, never gray-on-color.

## Type

Two faces through `next/font` in `app/layout.tsx`:

- **Archivo**, variable with the width axis. Headlines use the `.display` class: weight 800, 62% width, uppercase, 0.9 leading, `clamp(3rem, 9vw, 6rem)`. Body is the normal width.
- **Cedarville Cursive** (`font-script`): the sign, the nav name and the footer name only.

`font-mono` (system) is used only for dates and counters, with `tabular-nums`.

## Structure

Sections live in `app/sections/*.tsx`; shared pieces in `app/components/`. Order:

1. **Hero**: the name cut out of a dark curtain over the eye painting; scrolling dives through the letters.
2. **Experience**: giant artwork-filled company names, counting numbers, the AT&T cell-grid illustration.
3. Marquee, then **Selected work**: a pinned stage; each project bursts open in its own colours, with live links.
4. **More things I made**: an index; on a mouse a preview of the hovered project trails the cursor. Phones show inline thumbnails.
5. **Art**: a pinned sideways gallery of eight drawings, linked to Instagram.
6. **About** (bone): headline, a statement that lights up word by word, then Me / Toolkit / Education.
7. **Contact** (orange finale): big headline, magnetic email, a minimal underline form, socials, freelance line, location. Services and socials were merged in here.
8. **Footer**: the name set edge to edge, small print, back to top.

## Flair, all drawn from the hero painting

- The mouse paints a brush stroke in the painting's pigments that dries in under a second (`components/paintTrail.tsx`).
- Company names fill with artwork, not flat color.
- Two counter-running tickers speed up and lean with scroll velocity (`components/marquee.tsx`).
- Art is a pinned sideways gallery on wide screens, with framed paintings that swing as they pass.

## Navigation

`sections/navbar.tsx` is a frame, not a bar: script name and current section top left, Dallas time, "Let's talk" and "Menu" top right, all in a difference blend so they read over any colour. It tucks away on scroll down. "Menu" opens a full-screen index (clip-path wipe, staggered giant links, an artwork preview per link, email, socials, resume); Escape closes it and smooth scroll pauses while it is open.

## Performance notes

- Screenshots are in `public/work/` (about 100 to 220 KB each); artwork in `public/art/`.
- WebGL scene, particles and Lottie pause or load only when near the viewport.

## Do not

- Add gradient text, kickers above headings, section numbers, or invented claims.
- Add a second smooth-scroll library.
