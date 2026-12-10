---
name: La Belle Vallée – Beim Vito
description: Wood-fired pizzeria in Fouhren; a classic restaurant website done properly – real food photo, white ground, dark text, one red.
colors:
  grund: "#ffffff"
  grau: "#f4f3f1"
  grau-tief: "#e6e3df"
  linie: "#e4e2df"
  punkt: "#c9c6c1"
  feldrand: "#8c8781"
  tinte: "#1c1a19"
  text-2: "#5b5753"
  rot: "#a82418"
  rot-tief: "#8f1d13"
  rot-hell: "#e2564b"
  nacht: "#191817"
  nacht-2: "#262422"
  hell: "#f6f5f3"
  hell-2: "#b9b5b0"
  platzhalter: "#6e6a66"
  fehler: "#b3261e"
  fehler-text: "#a0231c"
  fehler-grund: "#fdf3f1"
  offen: "#fff3cd"
  offen-text: "#7a5200"
  offen-text-tief: "#5c3d00"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 4.4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.024em"
  headline-page:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 2.875rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 2.7vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.018em"
  headline-dark:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, serif"
    fontSize: "clamp(2rem, 4.2vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.012em"
    fontVariation: "'opsz' 28"
  wordmark:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "-0.014em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0.006em"
  title-wide:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "-0.014em"
  lead-wide:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  detail:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  photo: "4px"
  control: "6px"
  sheet: "8px"
  bar: "10px"
  pill: "999px"
spacing:
  gutter: "20px"
  gutter-wide: "40px"
  container: "1280px"
  band: "72px"
  band-wide: "112px"
components:
  button-primary:
    backgroundColor: "{colors.rot}"
    textColor: "{colors.grund}"
    rounded: "{rounded.control}"
    height: "52px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.rot-tief}"
    textColor: "{colors.grund}"
  button-primary-disabled:
    backgroundColor: "{colors.grau-tief}"
    textColor: "{colors.text-2}"
  button-outline:
    textColor: "{colors.tinte}"
    rounded: "{rounded.control}"
    height: "52px"
    padding: "0 24px"
  input:
    backgroundColor: "{colors.grund}"
    textColor: "{colors.tinte}"
    rounded: "{rounded.control}"
    height: "52px"
    padding: "12px 14px"
  segment-selected:
    backgroundColor: "{colors.tinte}"
    textColor: "{colors.grund}"
    rounded: "{rounded.control}"
    height: "52px"
  site-head:
    backgroundColor: "{colors.grund}"
    textColor: "{colors.tinte}"
    height: "76px"
  dark-band:
    backgroundColor: "{colors.nacht}"
    textColor: "{colors.hell}"
  grey-band:
    backgroundColor: "{colors.grau}"
    textColor: "{colors.tinte}"
  cart-bar:
    backgroundColor: "{colors.nacht}"
    textColor: "{colors.hell}"
    rounded: "{rounded.bar}"
---

# Design System: La Belle Vallée – Beim Vito

## Overview

**Creative North Star: "The White Tablecloth"**

The site is the classic restaurant website, done with care instead of by template. A large, real photo of food or of the room carries the mood. Everything a guest reads or touches sits on a white ground in dark ink. The one red belongs to actions and links, the way the only colour on a laid table comes from the food. The calm comes from order, not from decoration: a clear hero, a plain info strip, a menu set like a printed card, and open groups divided by rules instead of boxes.

Density is generous on the home page and tight where guests do things (menu, order steps, forms). Atmosphere lives only in the photographs and in a few full-width dark bands for the oven, the order status and the footer. Inside those bands, and only there, Bodoni Moda appears as the restaurant's signboard voice. This system deliberately replaced an earlier cream-and-ember mood page, with its glowing dots, oversized serif display and content cut into rounded cards. None of those return.

**Key Characteristics:**
- White ground, ink text, one tomato red for actions and links
- Real photographs, large and few; the hero runs full width
- Groups stand open under a rule; no cards, no shadows on content
- Bodoni Moda only for the wordmark and for headlines on dark bands
- Small, quiet corners (4px on photos, 6px on controls)
- Motion only where it explains something: the arch drawing, the FAQ unfolding, the press feedback

## Colors

A near-monochrome warm-neutral palette with a single deep tomato red; dark bands give the page its depth.

### Primary
- **Tomato Red** (`rot`): primary buttons, text links, the active nav item, the hover underline on headings and tiles, and the focus ring on light grounds. It is never used as a large surface or a decorative fill.
- **Deep Tomato** (`rot-tief`): hover state of the primary button. The pressed state goes one step darker still (#7a180f).
- **Bright Tomato** (`rot-hell`): the red used on dark bands only, for link underlines, step numbers in the oven band, the fire glow and the guest's own disc in the arch drawing, and the 404 drawing. It is never used on white, where it fails contrast for text.

### Neutral
- **Tablecloth White** (`grund`): the page ground, the header, form fields, and text on red buttons.
- **Linen Grey** (`grau`): full-width bands with crisp edges (the menu excerpt, the FAQ), the segment control track, and photo placeholders.
- **Deep Linen** (`grau-tief`): the photo loading ground, the disabled primary button, and empty stars in the rating.
- **Hairline** (`linie`): rules between info-strip cells, list rows, menu entries and contact columns, and the header's bottom edge.
- **Leader Dot** (`punkt`): the dotted leader between dish name and price.
- **Field Edge** (`feldrand`): input borders at 1.5px; it reaches the 3:1 contrast that controls need on white.
- **Ink** (`tinte`): all text on light grounds, the 2px group rule, the selected segment, the dark "+" quantity button, and the outline button ring.
- **Second Ink** (`text-2`): secondary text, labels, hints, and leads on white.
- **Oven Night** (`nacht`) and **Masonry** (`nacht-2`): the dark full-width bands (oven, status, 404, footer), the cart bar, the mobile order bar, and the arch masonry.
- **Flour Light** (`hell`) and **Ash** (`hell-2`): text on dark bands, primary and secondary.
- **Placeholder Grey** (`platzhalter`): placeholder text in fields (4.5:1 on white).
- **Error Red** (`fehler`) on **Error Blush** (`fehler-grund`): the border and fill of invalid fields and of the error summary. Error messages use **Error Ink** (`fehler-text`).
- **Open-Point Yellow** (`offen`) with **Open-Point Ink** (`offen-text`, `offen-text-tief`): preview builds only. These colour the `[FEHLT]` / `[UNBESTÄTIGT]` marks and the "send failed" notice; the marks never appear on the live site.

### Named Rules
**The One Red Rule.** Tomato red marks only what can be pressed or followed. If an element is red, a tap does something; if it can't be tapped, it isn't red.

**The Daylight Red Rule.** On white use `rot`; on dark bands use `rot-hell`. Never swap them, because each fails contrast on the other ground.

## Typography

**Display and Text Font:** Schibsted Grotesk (with ui-sans-serif, system-ui)
**Signboard Font:** Bodoni Moda (with Bodoni 72, Didot, serif)

**Character:** A sturdy, friendly grotesque does all the work; it reads well at large sizes for older guests on phones. The Parma-born Didone is kept for the name over the door and the headlines spoken in the oven's dark.

### Hierarchy
- **Display** (700, clamp 2.125–3.5rem, line-height 1.05): the hero H1 only, white over the photo on desktop and ink on white on mobile.
- **Page Headline** (700, clamp 2–2.875rem, line-height 1.08): the H1 of subpages.
- **Headline** (700, clamp 1.625–2.25rem, line-height 1.12): section H2s on light grounds. Inside open groups a smaller step is used (clamp 1.375–1.75rem).
- **Dark Headline** (Bodoni Moda 500, clamp 2–3.25rem, line-height 1.05, opsz 28): H2s on dark bands (both oven-band headlines, the status page, the 404) and the large status line. Italic is used in exactly one place: the number word in the oven headline ("*Vier* Minuten").
- **Wordmark** (Bodoni Moda 600, 1.5rem rising to 1.6875rem from 768px; the footer mark is clamp 2–2.75rem at opsz 28): "La Belle Vallée", with a small Schibsted tagline under it.
- **Title** (700, 1.25rem rising to 1.375rem as Title Wide, line-height 1.22): H3s, dish names at 1.125rem, and tile titles.
- **Body** (400, 1.0625rem rising to 1.125rem from 768px, line-height 1.6): running text, at most 62ch per line.
- **Lead** (400, 1.125rem rising to 1.1875rem as Lead Wide, line-height 1.55, Second Ink): the first sentence under a page or section headline.
- **Label** (500, 0.875rem, line-height 1.45): info-strip labels, hints, field captions, and the menu's small print.
- **Detail** (400, 1rem, line-height 1.5): dish descriptions, field labels (in 700), and the menu's allergen lines.
- **Small** (400, 0.9375rem, line-height 1.5): tile text, secondary lines in the info strip and cart, and segment labels.
- **Caption** (500, 0.8125rem): the wordmark tagline, the rating date, and "sample price" notes.

### Named Rules
**The Signboard Rule.** Bodoni Moda appears only as the wordmark or on a dark ground, always at a fixed optical size of 28 (`font-variation-settings: 'opsz' 28`). With automatic optical sizing its hairlines vanish on dark backgrounds.

**The Plain Numbers Rule.** Fixed times, prices and phone numbers use proportional lining figures, because Schibsted's tabular colon and comma open wide gaps. Tabular figures are only for numbers that change live (the wait time and the queue count).

## Layout

The page uses a 1280px container with a 20px gutter, widened to 40px from 768px. Desktop compositions sit on a 12-column grid and are left-aligned and asymmetric. Headlines start in column 1, and photos break out to the right viewport edge (the dining-room photo, the desktop hero).

Rhythm is deliberately uneven, and sections differ in what they are, not just what they hold:
- **Hero:** full-bleed. On desktop, from 768px, it is a 72svh photo with the text over a dark left gradient. On mobile, the photo is 4:3 and the text sits beneath it on white.
- **Info strip:** sits directly under the hero. Four cells divided by hairlines; two columns from 640px and four from 1100px.
- **Offer:** one large pizza photo plus two smaller ones (pasta, dining room). On desktop the pizza takes columns 1–7 over two rows at 1:1, with the others in columns 8–12 at 16:10. On mobile the pizza is full width at 4:3, followed by a pair at 1:1.
- **Full-width bands:** grey bands pad 72px rising to 112px. Dark bands run full width with no corners.
- **Section gaps:** vary between 56px and 128px instead of repeating one value.

Mobile is designed first. From 1024px, contact becomes three columns, and the order flow gets a sticky cart column beside the steps.

## Elevation & Depth

The system is flat. Depth comes from tone: white, then Linen Grey bands, then Oven Night bands. Real photographs are the only rich surfaces. Content never carries a shadow. The single shadow belongs to floating chrome that hovers over scrolling content, the mobile order bar (`0 14px 30px -16px rgb(25 24 23 / 0.7)`), and it exists to separate that bar from what passes underneath.

### Named Rules
**The Open Table Rule.** Groups (order steps, forms, contact columns) stand open on white under a rule: a 2px ink rule for a group the guest works through, and a 1px hairline for the information beside it. A filled container is allowed in only two places: the dark cart bar of the order flow, and the white board that holds the order details on the dark status band.

## Shapes

Corners are small and quiet: 4px on photographs and 6px on buttons, fields, the segment control and focus rings. The mobile menu sheet and the segment track use 8px. The mobile order bar and the cart bar use 10px. Grab handles and the preview switch are pills, and the quantity buttons are full circles. The hero photo and all full-width bands have no corners. A photo that breaks out to the viewport edge keeps its radius only on the inner side. Lines carry the structure: hairlines, the 2px group rule, and the dotted menu leader.

## Components

### Buttons
- **Shape:** 6px corners, 52px tall (48px inside the mobile bar), with an icon slot on the left.
- **Primary:** Tomato Red with white Schibsted 700 at 1.0625rem and 0 24px padding. There is one per screen, and its label never ends in an arrow.
- **Hover / Focus / Press:** hover moves to Deep Tomato. Press responds on touch-down: the button scales to 0.97 within 90ms and the colour darkens. Focus shows a 3px ink outline at a 3px offset (light outline on dark bands).
- **Outline:** a 1.5px ink inset ring on transparent, used for "Call" and secondary actions. Over the desktop hero photo the ring and text turn white.
- **Disabled:** Deep Linen with Second Ink text, and no press motion.

### Inputs / Fields
- **Style:** white, with a 1.5px Field Edge border, 6px corners, a minimum height of 52px, and text at least 16px. The label sits above the field in 700 1rem; "optional" follows it in 500 0.875rem Second Ink.
- **Focus:** the border turns ink and gains a 3px tomato halo (`0 0 0 3px rgb(168 36 24 / 0.45)`).
- **Error:** an Error Red border on Error Blush, with the message directly under the field.
- **Segment control:** a Linen Grey track with a hairline ring. The selected option is ink with white text, and every option is 52px tall.

### Navigation
- **Header:** white and sticky, 64px tall rising to 76px, with a hairline beneath. The Bodoni wordmark sits on the left.
- **Desktop links:** Schibsted 500 ink. On hover, a 2px red underline grows from the left. The current page shows in red with the underline in place. The phone number appears as an outline button.
- **Mobile:** a "Menü" button opens a sheet with large links.
- **Language switcher:** made of real links.

### Menu List (signature)
The menu reads like a printed card, never a grid of cards. Each dish name sits in Title weight, followed by a dotted leader in Leader Dot and the price on the right in 700. The description and allergens follow in Second Ink. Features appear as small italic words, never coloured badges, and categories sit under an ink rule. The allergen legend sets its numbers right-aligned in a fixed 1.5em gutter.

### Info Strip
A plain row of four facts directly under the hero: opening status, online pickup wait, address, phone. Each cell has a Label above a bold value, with hairlines between cells and no icons or boxes.

### Offer Tiles
A photo above a headline link and one line of text. The link's hit area stretches over the whole tile. Hovering (pointer devices only) brings the photo gently closer (scale 1.04 over 900ms) and draws the red underline under the title. This is the page's one mouse interaction.

### Oven Arch (signature)
A line drawing in the dark oven band: Ash strokes and a Bright Tomato fire glow, with discs for the orders. It draws itself once when it scrolls into view, then the discs roll in. On the status page the same arch shows the guest's own disc in Bright Tomato with their initial, and the others in grey. With reduced motion the drawing is complete from the start.

### FAQ
Questions sit on hairlines with a drawn plus/minus at the end. Each answer unfolds in height with a critically damped spring, and the plus turns into a minus.

## Do's and Don'ts

### Do:
- **Do** let one large real photo carry the mood of a section, and run the hero edge to edge.
- **Do** keep text and controls on white or Linen Grey in ink. Use Oven Night only for full-width bands.
- **Do** separate groups with a 2px ink rule and information with 1px hairlines.
- **Do** set Bodoni Moda at `'opsz' 28` and only on dark grounds or as the wordmark.
- **Do** keep one primary action per screen, in Tomato Red, 52px tall.
- **Do** set the menu as a list with dotted leaders and proportional price figures.

### Don't:
- **Don't** put content in grey or white rounded cards, and don't give content a shadow.
- **Don't** bring back cream grounds, ember orange, glowing dots, halos, grain or gradient decoration.
- **Don't** use Bodoni Moda for headlines on white, and don't set any headline in a display size outside the hero.
- **Don't** colour anything red that cannot be pressed or followed.
- **Don't** line up rows of equal tiles or use carousels for the offer.
- **Don't** put an arrow after button labels, an uppercase kicker above a headline, or meta lines joined by mid-dots.
