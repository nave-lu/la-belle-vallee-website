---
name: La Belle Vallée – Beim Vito
description: Wood-fired pizzeria in Fouhren; the site is the real Gaststube in daylight, with the slate-clad oven at its heart.
colors:
  glut: "#e8703a"
  glut-hell: "#f07e48"
  glut-dunkel: "#b04315"
  link: "#a63f13"
  buche: "#c9a46a"
  putz: "#f5f0e8"
  putz-2: "#efe8dc"
  stein: "#e9e1d3"
  stein-tief: "#d3c6b2"
  weiss: "#fffdf9"
  schiefer: "#2a2724"
  schiefer-2: "#34302c"
  russ: "#1b1512"
  teig: "#5e4e42"
  mehl: "#f1e7da"
  asche: "#c9b8a6"
  ziegel: "#5a2e1c"
  field-stroke: "#9c8a7b"
  error: "#b3261e"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6.4vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.032em"
  headline-page:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 5vw, 3.625rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.7vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  headline-slate:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, Times New Roman, serif"
    fontSize: "clamp(2.25rem, 5.6vw, 4.25rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  numeral-slate:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, Times New Roman, serif"
    fontSize: "clamp(2rem, 7vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.015em"
    fontFeature: "\"tnum\", \"lnum\""
  wordmark:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  title-panel:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.018em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  dish:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
    fontFeature: "\"lnum\", \"pnum\""
  lead:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
  button:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.005em"
rounded:
  xl: "28px"
  xl-wide: "36px"
  lg: "22px"
  lg-wide: "26px"
  md: "16px"
  pill: "999px"
  circle: "50%"
  bar: "28px"
  panel: "22px"
  segment: "18px"
  field: "12px"
spacing:
  gutter: "20px"
  gutter-wide: "40px"
  container: "1280px"
  grid-gap: "24px"
  cluster: "12px"
  stack: "18px"
  section: "88px"
  section-step: "120px"
  section-wide: "140px"
components:
  button-primary:
    backgroundColor: "{colors.glut}"
    textColor: "{colors.russ}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.glut-hell}"
    textColor: "{colors.russ}"
  button-primary-active:
    backgroundColor: "#dc6330"
    textColor: "{colors.russ}"
  button-primary-disabled:
    backgroundColor: "#cdbfae"
    textColor: "#4b3f36"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.russ}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "54px"
  button-secondary-slate:
    backgroundColor: "transparent"
    textColor: "{colors.mehl}"
    rounded: "{rounded.pill}"
    height: "54px"
  nav-link:
    textColor: "{colors.russ}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "44px"
  input:
    backgroundColor: "{colors.weiss}"
    textColor: "{colors.russ}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
    height: "52px"
  input-invalid:
    backgroundColor: "#fdf3f1"
    textColor: "{colors.russ}"
  segment:
    backgroundColor: "{colors.putz-2}"
    rounded: "{rounded.segment}"
    padding: "6px"
  segment-option-selected:
    backgroundColor: "{colors.russ}"
    textColor: "{colors.putz}"
    rounded: "13px"
    height: "52px"
  qty-increment:
    backgroundColor: "{colors.russ}"
    textColor: "{colors.putz}"
    rounded: "{rounded.circle}"
    size: "48px"
  qty-decrement:
    backgroundColor: "transparent"
    textColor: "{colors.russ}"
    rounded: "{rounded.circle}"
    size: "48px"
  photo:
    backgroundColor: "{colors.stein-tief}"
    rounded: "{rounded.lg}"
  photo-hero:
    backgroundColor: "{colors.stein-tief}"
    rounded: "{rounded.xl}"
  dish-row:
    textColor: "{colors.russ}"
    typography: "{typography.dish}"
  faq-row:
    backgroundColor: "transparent"
    textColor: "{colors.russ}"
    rounded: "{rounded.md}"
    padding: "16px 14px"
    height: "68px"
  header-material:
    backgroundColor: "rgb(245 240 232 / 0.74)"
    textColor: "{colors.russ}"
    height: "64px"
  status-dot:
    backgroundColor: "{colors.glut}"
    rounded: "{rounded.circle}"
    size: "9px"
  slate-band:
    backgroundColor: "{colors.schiefer}"
    textColor: "{colors.mehl}"
  order-bar:
    backgroundColor: "{colors.schiefer}"
    textColor: "{colors.mehl}"
    rounded: "{rounded.bar}"
    padding: "10px 10px 10px 22px"
  form-panel:
    backgroundColor: "{colors.weiss}"
    textColor: "{colors.russ}"
    rounded: "{rounded.panel}"
    padding: "26px 20px 30px"
---

# Design System: La Belle Vallée – Beim Vito

## Overview

**Creative North Star: "Gaststube aus Stein und Holz"**

The site is the real dining room of the pizzeria in daylight: lime-washed plaster walls, quartzite stone, a little light beech, and at the centre the slate-clad oven with live fire. You walk through it in the order you would walk through the room. Plaster carries everything you read and operate, stone bands mark a change of subject, and only when you reach the oven does the ground turn to slate, with firelight rising from its foot. Every first screen answers the same question before anything else: wood-fired pizza and pasta in Fouhren, open today until a given hour, order online or call 83 44 13.

The system is light, calm and plain-spoken so that an older regular on a phone can order without help. Type is large, buttons are large, and each screen has one action in Ember Orange. Character comes from material, real photographs and behaviour, not from ornament. Surfaces share one family of soft, continuous corners (squircles where the browser can draw them); the only drawn shape is the oven mouth in the Ofenplan. The header is a frosted plaster material that appears only once content scrolls beneath it. Everything you touch answers on press and moves on springs that start from where it is, keep the finger's speed and can be caught and reversed mid-flight (Apple's fluid-interface principles, translated to the web). Photographs are real (the client's own where released, labelled stock otherwise) and share one grading so later client photos fit.

The world deliberately refuses the dark mood-board restaurant page: no dark page ground, no glowing orange halos or pointer lights, no boxed card grids, no drawings standing in for photographs, no badges.

**Key Characteristics:**
- Light lime-plaster ground with soft mottling and grain; never a flat fill.
- Slate appears only where the oven is: oven band, Ofenplan, 404, footer, and the bars that carry the order.
- One corner family: photos and panels 22/26px, large surfaces (hero photo, oven slab, footer, sheets) 28/36px, small rows 16px; controls are pills and circles. Squircle corners where supported.
- Schibsted Grotesk 700 heads everything on light grounds; Bodoni Moda is the wordmark and the voice on slate.
- Ember Orange only for actions and fire; orange text on light grounds is Kiln Rust.
- Lists, not cards: the menu, FAQ and legal text stand directly on plaster or stone with hairline rules.
- Motion is physical, not decorative: press feedback on pointer-down, springs (damping 1, response 0.3–0.5 s) for every sheet, fold and glide, velocity handed over on release, momentum projected, rubber-banding at edges. One hover (photo zoom in the offer shelf), one authored scroll moment (the oven arch draws itself).

## Colors

A warm, low-chroma room of plaster, stone and slate, lit by one saturated ember.

### Primary
- **Ember Orange** (`glut`): the only saturated color. Fills the primary button (with Soot text, 5.9:1), the open status dot, the Google stars, the oven drawings and the fire inside them, the disc that marks "your" order, and the 2px underlines that draw on hover. On slate it may be large text or a 2px line (4.8:1). It is never a large surface, never text on plaster (2.7:1), never a glow behind content.
- **Fanned Ember** (`glut-hell`): primary button hover, and the hot centre of the Ofenplan fire gradient.
- **Banked Ember** (`glut-dunkel`): focus outlines on light grounds (5.1:1 on plaster), checkbox and radio `accent-color`, text caret.
- **Kiln Rust** (`link`): inline text links and the "Sonderwunsch" toggle on light grounds (5.5:1 on plaster, 4.8:1 on stone). Hover turns the text Soot and the underline Ember.

### Secondary
- **Light Beech** (`buche`): the dotted 2px leader between dish name and price. Wood is a thread through the room, not a fill.

### Neutral
- **Lime Plaster** (`putz`): the page ground everywhere, painted with three soft radial clouds (light from upper left, like a window) and 5% multiply grain. Also the full-screen mobile menu.
- **Plaster Shadow** (`putz-2`): segmented-control track, map ground, hover tint in dropdowns.
- **Quartzite** (`stein`): stone bands (menu excerpt, FAQ) that fade in and out over 80px (120px from 768px), preview strips.
- **Deep Quartzite** (`stein-tief`): photo placeholder ground before an image loads, empty rating stars.
- **Whitewash** (`weiss`): form fields, the white panels of Operate surfaces, the language dropdown.
- **Oven Slate** (`schiefer`): oven band, status page, 404, footer, notice strip, order bar and mobile action bar. Its band gradient deepens to `#24211f` and carries 6% overlay grain.
- **Slate Edge** (`schiefer-2`): hover on the filled quantity button.
- **Soot** (`russ`): all text on light grounds (about 15:1), the 2px rule under menu category heads and cart totals, selected segment and filled quantity button, focus outline on buttons.
- **Dark Dough** (`teig`): secondary text, leads, hints, wordmark tagline on light grounds (7.0:1 on plaster, 6.1:1 on stone).
- **Flour** (`mehl`): text, headlines and outline buttons on slate; the disc of an order already in the oven.
- **Ash** (`asche`): secondary text on slate (7.7:1), discs of orders ahead of you.
- **Oven Brick** (`ziegel`): only inside the Ofenplan drawing, as the brick ring of the oven mouth at 55% opacity.
- **Worn Stone Stroke** (`field-stroke`): 1.5px field borders (3.2:1 against Whitewash).
- **Signal Red** (`error`): invalid field border and form-summary border; error text is `#a0231c`, invalid field ground `#fdf3f1`, summary ground `#fdecea`.

### Named Rules
**The Glut Is Fire Rule.** Ember Orange marks what you can press and what burns. It never fills a section, never sits behind content as a halo, never follows the pointer. The only orange light in the room is firelight at the foot of a slate band and inside an oven drawing.

**The Slate Is the Oven Rule.** The ground is plaster. Slate appears only where the oven is or where the order is being carried: oven band, Ofenplan status page, 404, footer, notice strip, order bar, mobile action bar. There is no dark mode and no dark page.

**The Rust for Words Rule.** When text must read as orange on a light ground, it is Kiln Rust (#a63f13), not Ember.

## Typography

**Display Font:** Schibsted Grotesk (with ui-sans-serif, system-ui)
**Body Font:** Schibsted Grotesk
**Slate and Wordmark Font:** Bodoni Moda (with Bodoni 72, Didot, Times New Roman)

**Character:** A sturdy, friendly grotesk does the talking on plaster, set heavy and tight like a painted shop sign; Bodoni Moda, the Parma face, is the house name and the voice of the oven, appearing only on slate where its hairlines glow against the dark. Both are self-hosted WOFF2. Hyphens and dashes inside Bodoni are drawn from Schibsted via `unicode-range`, because Bodoni's dashes vanish to hairlines at display sizes.

### Hierarchy
- **Display** (Schibsted 700, `clamp(2.5rem, 6.6vw, 5.25rem)`, line-height 0.98, -0.038em, balanced): the home H1 only. Tracking tightens as size grows; small text gets +0.006em.
- **Page headline** (Schibsted 700, `clamp(2.125rem, 5vw, 3.625rem)`, 1.02, -0.032em): H1 of inner pages on plaster.
- **Headline** (Schibsted 700, `clamp(1.75rem, 3.9vw, 3rem)`, 1.05, -0.028em): section H2 on plaster and stone.
- **Slate headline** (Bodoni Moda 500, `clamp(2.25rem, 5.6vw, 4.25rem)`, 1.02, -0.015em, optical sizing auto; a smaller step `clamp(2rem, 4.2vw, 3.25rem)`): H2 and H1 on slate, always Flour.
- **Slate numeral** (Bodoni Moda 500, `clamp(2rem, 7vw, 3.25rem)`, tabular lining figures): the big queue line on the status page; step numbers in "So bestellen" at 2.5rem.
- **Wordmark** (Bodoni Moda 600, 1.5rem, 1.6875rem from 768px; footer mark `clamp(2.25rem, 5vw, 3.5rem)`): "La Belle Vallée", with a Schibsted 500 0.8125rem tagline in Dark Dough beneath.
- **Panel title** (Schibsted 700, `clamp(1.5rem, 3vw, 2.125rem)`, 1.12): headings inside white Operate panels.
- **Title** (Schibsted 700, 1.25rem, 1.375rem from 768px, 1.25): H3 (-0.014em), offer tile titles (1.0625rem to 1.25rem), FAQ questions (1.0625rem to 1.1875rem).
- **Dish** (Schibsted 700, 1.125rem, 1.3, lining proportional figures): dish name and price on the menu list.
- **Lead** (Schibsted 400, 1.125rem, 1.25rem from 768px, 1.55, max 58ch): the sentence under a headline, in Dark Dough (Ash on slate).
- **Body** (Schibsted 400, 1.0625rem, 1.125rem from 768px, 1.6, max 62ch): running text.
- **Label** (Schibsted 500, 0.875rem, 1.45): hints, allergens, legends, breadcrumbs. Field labels are 700 at 1rem; "optional" is 500 at 0.875rem in Dark Dough.
- **Button** (Schibsted 700, 1.0625rem, line-height 1, +0.005em): every button, sentence case.

### Named Rules
**The Bodoni-on-Slate Rule.** Bodoni Moda appears only as the wordmark and on slate. On plaster and stone every heading is Schibsted Grotesk 700 with negative tracking.

**The One Italic Rule.** The only italic display word on the site is the number in the oven headline ("Vier" / "Véier" Minuten), because the four minutes are the statement. Dish features ("vegetarisch") are small italic body words, not display emphasis.

**The Honest Figures Rule.** Fixed times, prices and phone numbers use lining proportional figures (Schibsted's tabular colon and comma are too wide). Tabular figures only where a number changes live: the queue count, the quantity field, the order-step counter.

## Layout

Mobile first, single column, photo before text. From 1024px a 12-column grid (24px gap) inside a 1280px container; gutters are 20px, 40px from 768px. The header is sticky (64px, 76px from 768px) and every sticky offset and `scroll-padding-top` is measured from it. The hero states the offer before anything else: the H1 runs across eleven columns, the lead sits in columns 1–6 and the status line, the one primary action and the call link stand in columns 8–12; below them a single cinematic photo spans the full width (2.25:1, 16:11 on phones, where it comes first). Menu excerpt and FAQ use a sticky four-column head at left and content from column 6 to 12. Inner page heads put the H1 in seven columns and a 4:5 photo in columns 9 to 12, flush right with the header. The Ofenplan status page is the one centered layout, because the oven stands in the middle.

The offer row ("Was es bei uns gibt") is a horizontal shelf of 4:5 photo tiles that bleeds to the viewport edge and always shows a slice of the next tile, so it reads as "more to the side" without a label. Touch scrolls natively with snap points; a mouse drags it 1:1 and it glides on with the release momentum to the nearest tile, rubber-banding at both ends. Round previous/next buttons appear only for fine pointers.

Section spacing is deliberately uneven: hero to offer 40px (72px desktop); oven slab margin 88px (140px), inset 8px (16px) from the viewport edges; stone bands padded 88px (140px); FAQ and contact 88px (120px); footer margin 120px (160px). Stone bands fade over 80px (120px) at both edges so no hard edge spans the width. Prose stops at 62ch, leads at 58ch, FAQ answers at 60ch. Below 480px, buttons in a row go full width. On the home page a slate action bar slides in on phones once the hero has passed and leaves above the footer; on the order page the summary bar is sticky at the bottom on phones (its item list rises out of it as a sheet) and becomes a 320px sticky right column from 1024px.

## Elevation & Depth

Depth comes from material layering first: plaster, then stone, then slate, each with its own grain. Shadows are rare, soft and long, with a negative spread so they read as contact on a surface, tinted slate-brown rather than grey. Only things that float or sit on top carry one: the primary button, white Operate panels, the language dropdown, the order bar and the mobile action bar.

### Shadow Vocabulary
- **Ember contact** (`box-shadow: 0 1px 0 rgb(255 255 255 / 0.35) inset, 0 6px 14px -10px rgb(122 46 14 / 0.7)`): primary button at rest; a 1px top highlight plus a soft, blurred contact shadow (not a hard offset). Hover deepens to `0 12px 22px -14px rgb(122 46 14 / 0.8)`.
- **Panel rest** (`box-shadow: 0 22px 44px -34px rgb(42 39 36 / 0.45)`): white panels on plaster, with a 1px `rgb(27 21 18 / 0.09)` border. On slate: `0 30px 60px -36px rgb(0 0 0 / 0.7)`, no border.
- **Dropdown** (`box-shadow: 0 24px 40px -24px rgb(42 39 36 / 0.5)`): language menu.
- **Floating bar** (`box-shadow: 0 18px 36px -18px rgb(42 39 36 / 0.8)`): mobile action bar and order bar; the desktop order column uses `0 24px 48px -30px rgb(42 39 36 / 0.9)`.

### Materials
Translucency marks the chrome that floats over moving content, nothing else.
- **Header material:** Lime Plaster at 74% with `blur(20px) saturate(1.7)`, fading out over its bottom 14px instead of a divider line. It is invisible at the top of the page and fades in over the first 56px of scroll (a scroll-driven animation; an IntersectionObserver sets `data-scrolled` where those are unsupported).
- **Menu sheet:** Lime Plaster at 92% with the same blur, over a 30% slate scrim.
- **Order bar and mobile action bar:** slate at 92% with `blur(20px) saturate(1.5)`; the desktop order column is solid slate because nothing scrolls under it.
- `prefers-reduced-transparency: reduce` and `prefers-contrast: more` turn every material solid; contrast mode adds a defined 1px border.

### Named Rules
**The Lime Wash Rule.** No ground is ever a flat fill. Plaster carries three soft radial clouds and 5% multiply grain; slate carries a linear deepening, 6% overlay grain and firelight at its foot (`radial-gradient(ellipse 70% 42% at 50% 112%, rgb(232 112 58 / 0.2), transparent 72%)`). At most two background layers plus grain.

**The Soft Contact Rule.** Every drop shadow is blurred with a negative spread and tinted warm. No hard offset shadows, no grey ambient glows.

## Shapes

One corner family governs the system, sized to the surface: 16px for small rows (FAQ rows, map, dropdown), 22px (26px from 768px) for photos and panels, 28px (36px from 768px) for the large surfaces: hero and inner-page photos, the oven slab, the status and 404 slabs, the top of the footer, the menu sheet. Where `corner-shape: squircle` is supported these corners are continuous curves, like hardware. Slate never spans the full width with a hard edge: it is an inset slab with rounded corners, and where a page ends at the oven (status page, 404) the footer follows as a second slab 8px (16px) below. Dish photos, when present, are 88px circles. The oven mouth is drawn only in the Ofenplan and its home-page sketch.

Everything you press is a pill (999px) or a circle (quantity buttons, FAQ toggle, cart remove, Ofenplan stage marks). Fields have gently rounded corners (12px), the segmented control 18px with 13px options, white panels 22px, the order bar 28px (24px on small phones and as the desktop column), the map sketch 18px. Rules are hairlines (`rgb(27 21 18 / 0.1–0.16)` on light, `rgb(241 231 218 / 0.12–0.14)` on slate) except the deliberate 2px Soot rule under category heads and totals, and the 2px dotted beech leader.

**The Sized Corner Rule.** Corner radius follows surface size, never a single radius everywhere: bigger surfaces read as thicker objects and take the bigger corner. No arch frames, no vault edges: the oven shape belongs to the Ofenplan alone.

## Components

### Buttons
Large, round and unmistakable; the button stays still and its icon answers.
- **Shape:** full pill (999px), at least 54px tall, 0 28px padding; 46px tall in the header, 48px in the mobile bar, 52px in the order bar.
- **Primary:** Ember Orange with Soot text and the ember contact shadow. One per screen: "Online bestellen", or the call button when online ordering is off. No arrow after the label.
- **Hover / Focus / Active:** hover Fanned Ember with a deeper contact shadow (180ms, `cubic-bezier(0.16, 1, 0.3, 1)`); focus a 3px Soot outline at 3px offset (Flour on slate); active (on pointer-down, 90ms) `#dc6330` and `scale(0.97)`, released on the spring curve; disabled `#cdbfae` with `#4b3f36` text, no shadow, no press. Every pressable element has `touch-action: manipulation`, so there is no tap delay.
- **Secondary / Call:** transparent with a 1.5px inset Soot ring (Flour ring on slate, 60% Flour in the order bar); hover tints 5% Soot (8% Flour on slate). The call button is this secondary with a 20px phone icon that tilts -14deg on hover.
- **Icon button:** 48px circle with a 1.5px Flour ring at 50%, in the mobile bar.

### Status line
- A 9px Ember dot before a 700-weight sentence ("Heute ab 18:00 geöffnet – der Ofen heizt schon vor."). Closed, rest day and special days swap the dot for a 2px Dark Dough ring. Computed in the browser; the static fallback is the hours table.

### Offer shelf (signature hover)
- Tiles `min(76vw, 320px)` wide on phones, `min(44vw, 340px)` from 640px, `clamp(280px, 27vw, 380px)` from 1024px; a 4:5 photo (22/26px corners, shared grading, small frosted "Stockfoto" chip at top left in the preview), then a Title-weight heading whose text is the link, stretched over the whole tile, then a short Dark Dough description.
- **Hover (hover-capable pointers only):** the photo scales to 1.045 with a touch of saturation over 900ms on the spring curve, while a 2px Ember underline draws under the title. Press scales the photo to 0.985. Keyboard focus outlines the whole tile (3px Banked Ember, 6px offset). A drag never triggers a link.

### Menu list (Tafel-Liste)
- Not cards: a board-style list directly on plaster or stone. Dish name left, price right in Dish type, joined by a 2px dotted Light Beech leader; description in Dark Dough at 1rem (max 54ch); allergens as a short number sequence with the legend at the end; features as small italic words. Each category opens with its name over a 2px Soot rule; categories are anchored and reachable from outline category pills (44px, 1.5px ring at 22%, hover Whitewash with a Soot ring). From 1100px the full menu sets in two columns, 72px apart.

### Inputs / Fields
- **Style:** Whitewash ground, 1.5px Worn Stone stroke, 12px radius, at least 52px tall, 16px text, 12px 14px padding; labels above in 700, hints beneath in 0.875rem Dark Dough. Selects carry a 20px Soot chevron.
- **Focus:** stroke turns Soot plus a 3px Ember ring at 45%. Hover darkens the stroke to Dark Dough.
- **Error:** Signal Red stroke on `#fdf3f1`, message in `#a0231c` 500 below the field; a red-bordered summary at the top lists every error.
- **Checkbox:** 26px native box tinted Banked Ember, never pre-checked.

### Segmented control
- Plaster Shadow track (18px radius, 6px padding, 1px inner hairline); two 52px options; the selected one fills Soot with Plaster text. A disabled option fades to 50% and is struck through.

### Quantity stepper
- Two 48px circles around a 700 1.25rem tabular number: minus is a 1.5px Soot ring, plus is filled Soot. Press scales to 0.94. Until a dish is chosen only the plus is shown.

### FAQ
- Native details rows on a stone band, separated by hairlines. Each summary is a 68px row with a 16px corner that tints on press and hover; the question in Title weight; a bare 24px plus at the right, no circle. Opening runs a spring on the answer's height (damping 1, response 0.42 s) while the vertical bar of the plus rotates and shrinks into a minus in the same rhythm. A second tap mid-way reverses from the current height with the current speed. Without JavaScript, or with reduced motion, it is the plain native toggle; find-in-page still opens answers.

### Navigation
- **Header:** sticky at the top, 64px (76px from 768px), transparent until content scrolls under it, then the header material (see Materials).
- **Desktop (from 1024px):** wordmark left; text links in Schibsted 500, 44px tall, with a 2px Ember underline that draws from the left on hover and stays for the current page (320ms); language switch as a details menu with real links in a Whitewash dropdown (16px radius); the call number as a 46px secondary button.
- **Mobile:** wordmark and a filled pill "Menü" button. The menu is a floating frosted sheet 8px from the edges (28px corners) that grows out of the button (`transform-origin` at the button) over a slate scrim: 1.75rem 700 links with a press tint, the call button, the opening hours and language pills (current one filled Soot). It follows the finger when dragged up, dismisses if the projected release point passes 30% of its height, springs back otherwise, and closes with Escape, the scrim or the close button; focus moves in and returns to "Menü".
- **Footer:** slate with 28/36px top corners; Bodoni wordmark, Ash group headings in 700 0.9375rem, the phone number at 1.375rem 700 with an Ember underline, links with a 1.5px Ember underline that draws on hover.

### Form panel (Operate surfaces only)
- Where the build needs a sheet to fill in (table request, order steps, demo payment) it uses a Whitewash panel: 22px radius, 1px hairline border, panel-rest shadow, 26px 20px 30px padding (40px 44px 44px from 768px). It holds forms only; menus, answers and running text never go in a box.

### Ofenplan (signature component)
The live view of your place at the oven, on slate and centered.
- **Oven mouth:** SVG arch with an Oven Brick ring at 55%, a Soot mouth and fire as a radial gradient from Fanned Ember through Ember to transparent, joints and courses as 2px Ember lines; the fire flickers in opacity over 3.2s unless motion is reduced.
- **Discs:** orders ahead are Ash; yours is Ember with your initial in Bodoni Moda Soot; orders in the oven are Flour; overflow is a dashed Ash ring. No names of other guests. When the queue advances, discs roll left into the arch in 600ms (transform only).
- **Readout:** the big line in Slate numeral type (Flour), the sentence beneath in 1.1875rem Flour (max 34ch), times always as a five-minute span.
- **Stages:** four 36px circle marks joined by 2px connectors (Ash at 28%, Ember once passed). Done is an Ember fill with a Soot check; current is an Ember ring with a centre dot and its label in Flour 700. State is never carried by color alone.
- **On the home page:** the same oven mouth as a line drawing in the slate band. It draws itself once over a faint 26% ghost (1600ms), three discs roll in (900ms, delayed 1300/1500/1700ms), and the three steps arrive at 0, 140 and 320ms from left, below and right over 16px, starting at 32% opacity so the band is never empty. This is the site's one authored scroll moment; with reduced motion everything is drawn and visible at once.

### Order bar
- Frosted slate bar that carries the sum and the next step: at the bottom of the screen on phones (28px radius, sum in Flour 700, primary button labelled with the next step's name), and from 1024px a solid sticky 320px right column (24px radius) with the short item list, sum, button and wait line.
- **Cart sheet (phones):** once something is in the cart a grab bar and a round chevron appear; tapping the sum or chevron, or dragging the bar up, lets the item list rise out of the bar on a spring (up to 45% of the screen) over a scrim. Drag follows 1:1, rubber-bands past full height, and on release settles open or closed by the projected endpoint. Escape and the scrim close it.

### Motion
- **Engine:** one small spring (`src/scripts/spring.ts`) parameterised like Apple's: damping ratio and response in seconds, semi-implicit Euler at 240 Hz. Retargeting keeps the current velocity, so every motion can be reversed without a jump. Release velocity comes from the last 100ms of pointer samples; landing points use Apple's projection `(v/1000)·0.998/(1−0.998)`; edges use `rubberband(x, d, 0.55)`.
- **Presets:** sheets and folds damping 1 with response 0.32–0.42 s; a flick release may use damping 0.8–0.86. CSS transitions use the same springs as `linear()` curves: `--spring` (damping 1, response 0.4, 590ms) and `--spring-bounce` (damping 0.8, response 0.35, 470ms); press feedback is `90ms ease-out`.
- **Reduced motion:** springs jump to their target, the FAQ is native, sheets appear without travel, and the oven drawing is complete.

### Photo grading
- Every photo: `filter: saturate(0.94) contrast(1.04)` and a soft-light overlay `linear-gradient(0deg, rgb(232 112 58 / 0.12) 0%, transparent 50%)` as warmth from the oven below, over a blurred colour placeholder on Deep Quartzite. Applied in CSS so client photos added later match.

## Do's and Don'ts

### Do:
- **Do** keep the page ground Lime Plaster (#f5f0e8) with its radial clouds and 5% grain, and let stone bands fade in and out over 80px (120px from 768px).
- **Do** size corners to the surface (16 / 22–26 / 28–36px, squircle where supported) and give every photo the shared grading.
- **Do** set every heading on plaster or stone in Schibsted Grotesk 700 with negative tracking, and keep Bodoni Moda for the wordmark and the slate.
- **Do** give each screen exactly one Ember primary button (54px pill, Soot text); the call button is the secondary outline with the phone icon.
- **Do** use Kiln Rust (#a63f13) for orange text on light grounds and Banked Ember (#b04315) for focus outlines.
- **Do** answer hover with a drawn Ember underline (2px; 1.5px in the footer) and, in the offer shelf, a slow zoom of the photo.
- **Do** give feedback on pointer-down, drive anything a finger can touch with a spring that starts from the on-screen value and inherits the release velocity, and let the user catch and reverse it at any moment.
- **Do** use lining proportional figures for fixed times, prices and phone numbers; tabular figures only where numbers change live.
- **Do** keep controls at least 44px tall (footer links 36px), fields and segment options 52px, quantity buttons 48px, and animate transform and opacity, once per element, with a complete reduced-motion state. The FAQ height spring is the one deliberate exception (a layout property, on one element at a time).

### Don't:
- **Don't** use a dark page ground or a dark mode; slate belongs to the oven band, the Ofenplan, the 404, the footer and the order bars.
- **Don't** draw glowing orange circles, blurred halos or pointer-following light; orange light exists only as firelight at the foot of the slate and inside oven drawings.
- **Don't** box content into card grids; the menu, FAQ and legal text stand on plaster or stone with hairline rules.
- **Don't** set Ember Orange as text on plaster or stone (2.7:1).
- **Don't** let a drawing stand in for a missing photograph; without a real photo the section runs as text only.
- **Don't** add badges or coloured tags to dishes; features are small italic words.
- **Don't** put an arrow after a button label or tracked uppercase labels above headings.
- **Don't** use hard offset shadows; every shadow is blurred, negative-spread and warm.
- **Don't** italicise display words other than the number in the oven headline.
- **Don't** frame photos in arches or let slate bands rise like vaults; and don't run a slate band edge to edge.
- **Don't** drive draggable or interruptible UI with fixed-duration CSS keyframes, and don't lock input while something animates.
- **Don't** draw a hard divider line under the header; the material fades at its edge.
