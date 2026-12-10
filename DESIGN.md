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
  arch: "9999px 9999px 0 0"
  arch-wide: "50% 50% 0 0 / 22% 22% 0 0"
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
  photo-arch:
    backgroundColor: "{colors.stein-tief}"
    rounded: "{rounded.arch}"
  photo-arch-wide:
    backgroundColor: "{colors.stein-tief}"
    rounded: "{rounded.arch-wide}"
  dish-row:
    textColor: "{colors.russ}"
    typography: "{typography.dish}"
  faq-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.russ}"
    rounded: "{rounded.circle}"
    size: "36px"
  faq-toggle-open:
    backgroundColor: "{colors.russ}"
    textColor: "{colors.weiss}"
    rounded: "{rounded.circle}"
    size: "36px"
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

The system is light, calm and plain-spoken so that an older regular on a phone can order without help. Type is large, buttons are large, and each screen has one action in Ember Orange. Character comes from material and one recurring shape, not from ornament. The arch of the oven mouth and of the wall niche is the only silhouette: photographs sit in arch windows, the slate bands rise like an oven vault, and the Ofenplan draws the oven mouth itself. Photographs are real (the client's own where released, labelled stock otherwise) and share one grading so later client photos fit.

The world deliberately refuses the dark mood-board restaurant page: no dark page ground, no glowing orange halos or pointer lights, no boxed card grids, no drawings standing in for photographs, no badges.

**Key Characteristics:**
- Light lime-plaster ground with soft mottling and grain; never a flat fill.
- Slate appears only where the oven is: oven band, Ofenplan, 404, footer, and the bars that carry the order.
- One shape: the arch. Photos live in arch windows; interactive controls are pills and circles.
- Schibsted Grotesk 700 heads everything on light grounds; Bodoni Moda is the wordmark and the voice on slate.
- Ember Orange only for actions and fire; orange text on light grounds is Kiln Rust.
- Lists, not cards: the menu, FAQ and legal text stand directly on plaster or stone with hairline rules.
- Motion is quiet and earned: one hover (photo moves inside its still arch), one authored scroll moment (the oven arch draws itself).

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
- **Quartzite** (`stein`): stone bands (menu excerpt, FAQ) that fade in and out over 80px (120px from 768px), the niche behind the hero arch, preview strips.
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
- **Display** (Schibsted 700, `clamp(2.5rem, 6.4vw, 4.75rem)`, line-height 1, -0.032em, balanced): the home H1 only.
- **Page headline** (Schibsted 700, `clamp(2.125rem, 5vw, 3.625rem)`, 1.04, -0.028em): H1 of inner pages on plaster.
- **Headline** (Schibsted 700, `clamp(1.75rem, 3.7vw, 2.75rem)`, 1.08, -0.022em): section H2 on plaster and stone.
- **Slate headline** (Bodoni Moda 500, `clamp(2.25rem, 5.6vw, 4.25rem)`, 1.02, -0.015em, optical sizing auto; a smaller step `clamp(2rem, 4.2vw, 3.25rem)`): H2 and H1 on slate, always Flour.
- **Slate numeral** (Bodoni Moda 500, `clamp(2rem, 7vw, 3.25rem)`, tabular lining figures): the big queue line on the status page; step numbers in "So bestellen" at 2.5rem.
- **Wordmark** (Bodoni Moda 600, 1.5rem, 1.6875rem from 768px; footer mark `clamp(2.25rem, 5vw, 3.5rem)`): "La Belle Vallée", with a Schibsted 500 0.8125rem tagline in Dark Dough beneath.
- **Panel title** (Schibsted 700, `clamp(1.5rem, 3vw, 2.125rem)`, 1.12): headings inside white Operate panels.
- **Title** (Schibsted 700, 1.25rem, 1.375rem from 768px, 1.25): H3, offer niche titles (1.0625rem to 1.25rem), FAQ questions (1.0625rem to 1.1875rem).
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

Mobile first, single column, photo before text. From 1024px a 12-column grid (24px gap) inside a 1280px container; gutters are 20px, 40px from 768px. Composition is left-aligned and asymmetric: the hero text takes six columns at left and the tall arch photo the right six, flush to the column edge with a slightly larger stone arch behind it like a niche in the wall. Menu excerpt and FAQ use a sticky four-column head at left and content from column 6 to 12. Inner page heads put the H1 in seven columns and a portrait arch photo in columns 9 to 12. The Ofenplan status page is the one centered layout, because the oven stands in the middle.

The offer row ("Was es bei uns gibt") is four niches of different widths (1.3fr 1fr 1fr 1fr) set at different heights (0, 72px, 28px, 104px offsets), like niches in a wall rather than a card grid; on phones it is two columns with 32px row gaps.

Section spacing is deliberately uneven: hero to offer 40px (72px desktop); oven band margin 88px (140px); stone bands padded 88px (140px); FAQ and contact 88px (120px); footer margin 120px (160px). Stone bands fade over 80px (120px) at both edges so no hard edge spans the width. Prose stops at 62ch, leads at 58ch, FAQ answers at 60ch. Below 480px, buttons in a row go full width. On the home page a slate action bar slides in on phones once the hero has passed and leaves above the footer; on the order page the summary bar is sticky at the bottom on phones and becomes a 320px sticky right column from 1024px.

## Elevation & Depth

Depth comes from material layering first: plaster, then stone, then slate, each with its own grain. Shadows are rare, soft and long, with a negative spread so they read as contact on a surface, tinted slate-brown rather than grey. Only things that float or sit on top carry one: the primary button, white Operate panels, the language dropdown, the order bar and the mobile action bar.

### Shadow Vocabulary
- **Ember contact** (`box-shadow: 0 1px 0 rgb(255 255 255 / 0.35) inset, 0 6px 14px -10px rgb(122 46 14 / 0.7)`): primary button at rest; a 1px top highlight plus a soft, blurred contact shadow (not a hard offset). Hover deepens to `0 12px 22px -14px rgb(122 46 14 / 0.8)`.
- **Panel rest** (`box-shadow: 0 22px 44px -34px rgb(42 39 36 / 0.45)`): white panels on plaster, with a 1px `rgb(27 21 18 / 0.09)` border. On slate: `0 30px 60px -36px rgb(0 0 0 / 0.7)`, no border.
- **Dropdown** (`box-shadow: 0 24px 40px -24px rgb(42 39 36 / 0.5)`): language menu.
- **Floating bar** (`box-shadow: 0 18px 36px -18px rgb(42 39 36 / 0.8)`): mobile action bar and order bar; the desktop order column uses `0 24px 48px -30px rgb(42 39 36 / 0.9)`.
- **Niche lip** (`box-shadow: inset 0 2px 0 rgb(255 255 255 / 0.6)`): the stone arch behind the hero photo.

### Named Rules
**The Lime Wash Rule.** No ground is ever a flat fill. Plaster carries three soft radial clouds and 5% multiply grain; slate carries a linear deepening, 6% overlay grain and firelight at its foot (`radial-gradient(ellipse 70% 42% at 50% 112%, rgb(232 112 58 / 0.2), transparent 72%)`). At most two background layers plus grain.

**The Soft Contact Rule.** Every drop shadow is blurred with a negative spread and tinted warm. No hard offset shadows, no grey ambient glows.

## Shapes

One silhouette governs the system: the round arch of the oven mouth and the wall niche, a semicircle on straight jambs (`9999px 9999px 0 0`). Portrait photographs (hero on desktop, offer niches, oven photo, inner page heads, family) sit in these arch windows with flat bottoms. Wide photographs flatten the arch (`50% 50% 0 0 / 22% 22% 0 0`; the mobile hero uses a 24% rise) rather than becoming rounded rectangles. Dish photos, when present, are 88px circles. The slate bands and footer rise at their top edge like a vault, 44px on phones and 96px from 768px; when a page already ends at the oven (status page, 404) the footer continues without a second rise.

Everything you press is a pill (999px) or a circle (quantity buttons, FAQ toggle, cart remove, Ofenplan stage marks). Fields have gently rounded corners (12px), the segmented control 18px with 13px options, white panels 22px, the order bar 28px (24px on small phones and as the desktop column), the map sketch 18px. Rules are hairlines (`rgb(27 21 18 / 0.1–0.16)` on light, `rgb(241 231 218 / 0.12–0.14)` on slate) except the deliberate 2px Soot rule under category heads and totals, and the 2px dotted beech leader.

**The One Arch Rule.** Photographs sit in arch windows. A photo is never a rounded-rectangle card; where a frame must be wide, the arch flattens.

## Components

### Buttons
Large, round and unmistakable; the button stays still and its icon answers.
- **Shape:** full pill (999px), at least 54px tall, 0 28px padding; 46px tall in the header, 48px in the mobile bar, 52px in the order bar.
- **Primary:** Ember Orange with Soot text and the ember contact shadow. One per screen: "Online bestellen", or the call button when online ordering is off. No arrow after the label.
- **Hover / Focus / Active:** hover Fanned Ember with a deeper contact shadow (180ms, `cubic-bezier(0.16, 1, 0.3, 1)`); focus a 3px Soot outline at 3px offset (Flour on slate); active `#dc6330`; disabled `#cdbfae` with `#4b3f36` text and no shadow.
- **Secondary / Call:** transparent with a 1.5px inset Soot ring (Flour ring on slate, 60% Flour in the order bar); hover tints 5% Soot (8% Flour on slate). The call button is this secondary with a 20px phone icon that tilts -14deg on hover.
- **Icon button:** 48px circle with a 1.5px Flour ring at 50%, in the mobile bar.

### Status line
- A 9px Ember dot before a 700-weight sentence ("Heute ab 18:00 geöffnet – der Ofen heizt schon vor."). Closed, rest day and special days swap the dot for a 2px Dark Dough ring. Computed in the browser; the static fallback is the hours table.

### Offer niche (signature hover)
- Arch photo (4:5; the wide pizza niche 3:4 on desktop) with the shared grading, then a Title-weight heading whose text is the link, stretched over the whole niche, then a short Dark Dough description.
- **Hover (hover-capable pointers only):** the photo scales to 1.055 and gains a touch of saturation over 900ms inside its still arch, while a 2px Ember underline draws under the title over 420ms. Keyboard focus outlines the whole niche (3px Banked Ember, 6px offset).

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
- Native details rows on a stone band, separated by hairlines, each summary at least 64px, the question in Title weight. A 36px circle with a 1.5px ring holds a two-bar plus; opening fills the circle Soot and folds the vertical bar away into a minus while the answer unfolds in height. Hover turns the question Kiln Rust.

### Navigation
- **Desktop (from 1024px):** wordmark left; text links in Schibsted 500, 44px tall, with a 2px Ember underline that draws from the left on hover and stays for the current page (320ms); language switch as a details menu with real links in a Whitewash dropdown (16px radius); the call number as a 46px secondary button.
- **Mobile:** wordmark and a pill "Menü" button with a 1.5px ring. The menu is a full-screen Lime Plaster panel with 1.75rem 700 links on hairlines, language pills (current one filled Soot) and the opening hours.
- **Footer:** slate with its rising top edge; Bodoni wordmark, Ash group headings in 700 0.9375rem, the phone number at 1.375rem 700 with an Ember underline, links with a 1.5px Ember underline that draws on hover.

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
- Slate bar that carries the sum and the next step: at the bottom of the screen on phones (28px radius, sum in Flour 700, primary button labelled with the next step's name), and from 1024px a sticky 320px right column (24px radius) with the short item list, sum, button and wait line.

### Photo grading
- Every photo: `filter: saturate(0.94) contrast(1.04)` and a soft-light overlay `linear-gradient(0deg, rgb(232 112 58 / 0.12) 0%, transparent 50%)` as warmth from the oven below, over a blurred colour placeholder on Deep Quartzite. Applied in CSS so client photos added later match.

## Do's and Don'ts

### Do:
- **Do** keep the page ground Lime Plaster (#f5f0e8) with its radial clouds and 5% grain, and let stone bands fade in and out over 80px (120px from 768px).
- **Do** put every photograph in an arch window (`9999px 9999px 0 0`, or the flattened `50% 50% 0 0 / 22% 22% 0 0` when wide) with the shared grading.
- **Do** set every heading on plaster or stone in Schibsted Grotesk 700 with negative tracking, and keep Bodoni Moda for the wordmark and the slate.
- **Do** give each screen exactly one Ember primary button (54px pill, Soot text); the call button is the secondary outline with the phone icon.
- **Do** use Kiln Rust (#a63f13) for orange text on light grounds and Banked Ember (#b04315) for focus outlines.
- **Do** answer hover with a drawn Ember underline (2px; 1.5px in the footer) and, in offer niches, a slow zoom of the photo inside its still arch.
- **Do** use lining proportional figures for fixed times, prices and phone numbers; tabular figures only where numbers change live.
- **Do** keep controls at least 44px tall (footer links 36px), fields and segment options 52px, quantity buttons 48px, and animate only transform and opacity, once per element, with a complete reduced-motion state.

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
