---
name: La Belle Vallée – Beim Vito
description: Wood-fired pizzeria in Fouhren; a pizza box you can read. Tomato red, kraft paper, cream sheets, a poster word, a handwritten note and a real cut-out pizza.
colors:
  pomodoro: "#cf3a26"
  kraft: "#d2ac80"
  kraft-tief: "#b98f62"
  basilico: "#2f6b3a"
  gold: "#f2b544"
  hellgold: "#ffe3b0"
  glut: "#ffc24b"
  grund: "#fff8ee"
  abzug: "#fffdf8"
  grau: "#f3e4ce"
  grau-tief: "#dcc09b"
  punkt: "#b8936a"
  feldrand: "#8c8781"
  tinte: "#24160e"
  text-2: "#4e3220"
  rot: "#c8341f"
  rot-tief: "#a3271a"
  nacht: "#24160e"
  nacht-2: "#3a2618"
  hell: "#fff8ee"
  hell-2: "#e3c9a8"
  fehler: "#b3261e"
  fehler-text: "#7c1a14"
  fehler-grund: "#fdf3f1"
  offen: "#fff3cd"
  offen-text: "#7a5200"
typography:
  poster-word:
    fontFamily: "Anton, Impact, Haettenschweiler, Arial Narrow, sans-serif"
    fontSize: "min(19.5vw, 9.75rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "-0.004em"
  poster-headline:
    fontFamily: "Anton, Impact, Haettenschweiler, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 7.2vw, 5rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "0.004em"
  page-title:
    fontFamily: "Anton, Impact, Haettenschweiler, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 7.6vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "0.004em"
  status-line:
    fontFamily: "Anton, Impact, Haettenschweiler, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 9vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0.01em"
  button:
    fontFamily: "Anton, Impact, Haettenschweiler, Arial Narrow, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.035em"
  hand-lead:
    fontFamily: "Caveat Brush, Segoe Print, Bradley Hand, cursive"
    fontSize: "clamp(2.125rem, 7.4vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  hand-note:
    fontFamily: "Caveat Brush, Segoe Print, Bradley Hand, cursive"
    fontSize: "clamp(1.5rem, 2.6vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0.005em"
  wordmark:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  wordmark-foot:
    fontFamily: "Bodoni Moda, Bodoni 72, Didot, serif"
    fontSize: "clamp(2.5rem, 5vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 0.95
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
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
  chip:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.02em"
rounded:
  print: "2px"
  sheet: "4px"
  segment-cell: "5px"
  segment: "8px"
  control: "12px"
  pill: "999px"
spacing:
  gutter: "20px"
  gutter-wide: "40px"
  container: "1280px"
  tear: "18px"
  band: "80px"
  band-wide: "136px"
components:
  button-primary:
    backgroundColor: "{colors.rot}"
    textColor: "#ffffff"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 28px"
  button-primary-hover:
    backgroundColor: "{colors.rot-tief}"
    textColor: "#ffffff"
  button-primary-on-red:
    backgroundColor: "{colors.grund}"
    textColor: "{colors.tinte}"
    rounded: "{rounded.pill}"
    height: "56px"
  button-outline:
    textColor: "{colors.tinte}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 28px"
  input:
    backgroundColor: "{colors.grund}"
    textColor: "{colors.tinte}"
    rounded: "{rounded.control}"
    height: "52px"
    padding: "12px 14px"
  segment-selected:
    backgroundColor: "{colors.rot}"
    textColor: "#ffffff"
    rounded: "{rounded.segment-cell}"
    height: "52px"
  qty-plus:
    backgroundColor: "{colors.rot}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    size: "48px"
  site-head:
    backgroundColor: "{colors.pomodoro}"
    textColor: "{colors.hell}"
    height: "64px"
  red-band:
    backgroundColor: "{colors.pomodoro}"
    textColor: "{colors.hell}"
  kraft-band:
    backgroundColor: "{colors.kraft}"
    textColor: "{colors.tinte}"
  sheet:
    backgroundColor: "{colors.grund}"
    textColor: "{colors.tinte}"
    rounded: "{rounded.sheet}"
    padding: "28px 20px 30px"
  print-frame:
    backgroundColor: "{colors.abzug}"
    rounded: "{rounded.print}"
    padding: "10px 10px 12px"
  receipt:
    backgroundColor: "{colors.grund}"
    textColor: "{colors.tinte}"
    padding: "22px 22px 20px"
  footer:
    backgroundColor: "{colors.nacht}"
    textColor: "{colors.hell}"
  mobile-bar:
    backgroundColor: "{colors.nacht}"
    textColor: "{colors.hell}"
    rounded: "10px"
---

# Design System: La Belle Vallée – Beim Vito

## Overview

**Creative North Star: "The Pizza Box"**

The site should look like it came out of the pizzeria, not out of a template. Its materials are the ones on the counter: tomato red, the brown kraft of a pizza box, cream order slips and a strip of tape. One huge poster word says what there is ("HOLZUEWEN"). A real pizza, cut out of its photo, lies across the type. Handwritten notes and drawn arrows point at things the way the chef would. Every reading or ordering task sits on a cream paper sheet with dark espresso text, so the loud parts never get in the way of the menu, the order or the form.

The page alternates between three surfaces. Tomato red is for the loud moments: the hero, "how to order online", the FAQ, the status page and the 404. Kraft paper carries the offer and everything to read, and it is the ground of every subpage. Cream sheets sit on top as pinned paper: the menu, the receipt with today's wait, the form and the order steps. Torn edges join the surfaces, never straight lines. This system replaces the earlier "White Tablecloth" round (white ground, ink, one red), which the client rejected as generic. None of its white ground, open groups or hairline-only structure come back.

**Key Characteristics:**
- Tomato red, kraft paper and cream sheets, joined by torn edges
- One poster word in Anton, a handwritten lead and notes in Caveat Brush, Bodoni Moda only for the name
- A real cut-out pizza in the hero; photos as taped prints, slightly tilted
- Everything readable or tappable on cream paper in espresso ink
- Pill buttons in poster type that tilt a little when hovered
- Motion that serves the scroll idea: the pizza turns as you scroll, the ticker runs with the scroll, the oven arch draws itself

## Colors

Warm, saturated and printed: red and kraft for surfaces, cream for paper, espresso for ink, gold as the highlight on red.

### Primary
- **Pomodoro** (`pomodoro`): the red surface of the header, hero, "how to order", FAQ, status page and 404. Its grain and radial shading only ever darken it, so cream text keeps at least 4.65:1.
- **Tomato** (`rot`): primary buttons on paper and kraft, text links on paper, the selected segment, the "+" quantity button, the receipt total and sheet titles. Deep Tomato (`rot-tief`) is its hover.
- **Gold** (`gold`): the highlight on red and espresso. It colours the hand-drawn underline under the H1, the nav underline, the step rail in the order header, the guest's own disc in the oven arch, the done marks on the status page, the 404 peel drawing and the footer tagline. On red it is used only for strokes and large shapes, never for small text.
- **Light Gold** (`hellgold`): the large step numerals in "how to order" (3.5rem, so large-text contrast 3.94:1 applies). Nowhere else.
- **Ember** (`glut`): the fire glow inside the oven arch drawings.

### Neutral
- **Kraft** (`kraft`) and **Deep Kraft** (`kraft-tief`): the pizza-box ground of the offer, the menu excerpt, the room, the contact section and every subpage body, with a drawn fibre texture. Deep Kraft is the scrollbar thumb.
- **Cream** (`grund`): paper sheets, the receipt, the ticker band, form fields and the mobile menu sheet. **Print White** (`abzug`) is the slightly brighter border of a photo print.
- **Sand** (`grau`) and **Deep Sand** (`grau-tief`): the segment track, photo loading grounds and empty rating stars.
- **Leader Dot** (`punkt`): the dotted leader between dish name and price.
- **Field Edge** (`feldrand`): input borders at 1.5px, giving the 3:1 that controls need on cream.
- **Espresso** (`tinte`, also `nacht`): all text on cream and kraft, outline buttons, the footer surface and the mobile order bar. **Roast** (`nacht-2`) is the masonry of the drawn oven.
- **Second Espresso** (`text-2`): leads, hints and secondary lines on cream and kraft (5.53:1 on kraft).
- **Flour** (`hell`) and **Crust** (`hell-2`): text on red and espresso, and the brick lines and waiting discs of the status oven.
- **Basil** (`basilico`): reserved for small dietary marks; it never becomes a surface.
- **Error** (`fehler`, `fehler-text`, `fehler-grund`) and **Open Point** (`offen`, `offen-text`): invalid fields and the error summary; preview-only marks for missing client facts.

### Named Rules
**The Ink-on-Kraft Rule.** Red text never sits directly on kraft (2.51:1). On kraft, links are espresso with a 2px tomato underline. On cream paper they are tomato.

**The Darken-Only Rule.** Texture and shading on Pomodoro may only darken it. Anything that lightens the red would push cream text below 4.5:1.

## Typography

**Poster Font:** Anton (with Impact, Arial Narrow)
**Hand Font:** Caveat Brush (with Segoe Print, Bradley Hand)
**Name Font:** Bodoni Moda (with Bodoni 72, Didot)
**Text and Control Font:** Schibsted Grotesk (with ui-sans-serif, system-ui)

**Character:** The shop sign shouts and the order slip whispers. Anton in capitals is the painted window sign. Caveat Brush is the chalk note from the chef. Bodoni Moda stays the name over the door. Schibsted Grotesk does every sentence, label and price so that a 70-year-old regular can read the menu on a phone.

### Hierarchy
- **Poster Word** (Anton, uppercase, min(19.5vw, 9.75rem) on mobile and clamp 6.5–10.5rem on desktop, line-height 0.84): exactly one word per page, the hero's "HOLZUEWEN", set from the `*…*` part of the H1.
- **Hand Lead** (Caveat Brush, clamp 2.125–3.5rem): the rest of the hero H1 around the poster word ("Pizza aus dem … zu Furen.").
- **Poster Headline** (Anton, uppercase, clamp 2.5–5rem, line-height 0.94): section H2s on red and kraft. An `<em>` inside switches to the hand font in tomato, used once, in the oven note ("*Véier* Minutten").
- **Page Title** (Anton, clamp 2.75–5.5rem): subpage H1s on the red page head.
- **Status Line** (Anton, clamp 2.5–4.25rem): the large queue line on the status page; gold once the order is ready.
- **Hand Note** (Caveat Brush, clamp 1.5–1.875rem): the menu note, the oven photo note, the dog note and captions. Always paired with a drawn arrow or underline when it points at something.
- **Wordmark** (Bodoni Moda 600): "La Belle Vallée" in the header (1.5rem) and footer (clamp 2.5–3.75rem), with a hand-font tagline.
- **Title** (Schibsted 700, 1.25rem): H3s, dish names (1.125rem), and the titles of sheets inside forms.
- **Body** (Schibsted 400, 1.0625rem rising to 1.125rem, line-height 1.6, max 62ch).
- **Lead, Detail, Small, Label** (Schibsted 400–500, 1.125 / 1 / 0.9375 / 0.875rem): leads, dish descriptions, secondary lines and field captions.
- **Button** (Anton, uppercase, 1.1875rem, tracking 0.035em).

### Named Rules
**The One Shout Rule.** A page has one poster word. Section headlines are posters too, but only the hero word goes to giant size. On subpages the giant word is the one marked in the H1 ("Unsere *Karte*"), capped a size below the home hero (8rem against 10.5rem) and fitted to its column, so long compounds break at their soft hyphen instead of running out of the frame.

**The Plain Numbers Rule.** Fixed times, prices and phone numbers use proportional lining figures. Tabular figures are only for numbers that change live (the wait and the queue).

## Layout

The container is 1280px, with a 20px gutter rising to 40px from 768px. Compositions are left-aligned and asymmetric. On desktop the hero splits 7:5: the type sits on the left, and the cut-out pizza bleeds off the right edge, overlapping the receipt. On mobile the order is H1, underline, pizza, lead, buttons, then the receipt.

Sections differ in what they are:
- **Hero** (red): poster word, cut-out pizza, two tomatoes and a receipt pinned below.
- **Ticker:** a tilted cream band with the offer in red capitals, sitting across the seam.
- **Offer collage** (kraft): three taped prints at different widths and tilts. One is large, and one overlaps the next row.
- **Menu excerpt** (kraft): a sticky head with a hand note and arrow, next to a tilted cream menu sheet.
- **Oven:** a full-width photo with a hand-written note and arrow, and a paper note overlapping its bottom edge.
- **How to order** (red): the drawn oven arch and three numbered steps on dashed rules.
- **Room** (kraft), **FAQ** (red) and **Contact** (kraft): the contact section holds a pinned form sheet and the map as a print.
- **Subpages:** a red page head built like the hero (hand-written H1 with one poster word, the gold underline, and on the menu, order and table pages a cut-out with two tomatoes bleeding off the right edge), which tears into a kraft body that carries the cream sheets. Text-only pages (legal, thanks, demo payment) keep the H1 and the underline without a picture.

Seams are 18px torn edges (an SVG mask), never straight lines across the full width. Vertical padding varies between about 80px and 150px; it never repeats one value.

## Elevation & Depth

Depth is physical: paper lies on paper. Sheets, prints, the receipt and the ticker carry a short, dense shadow at the edge and a long soft one beneath (`--paper-shadow`); a lifted print gets the deeper `--paper-shadow-up`. The receipt and the cut-out pizza use a drop-shadow filter so the zigzag edge and the pizza's outline cast the shadow. Tilts of 0.5–2.2° make things look placed by hand. Nothing glows, and there is no glass.

### Named Rules
**The Pinned Paper Rule.** A filled container is always a piece of paper: a cream sheet, a taped print, a receipt or a ticker band. There are no grey boxes and no rounded cards with a generic shadow.

## Shapes

Prints are nearly square-cornered (2px), and sheets are 4px. Fields are 12px. Buttons, chips and the quantity buttons are pills or full circles. Tape strips have serrated ends. The receipt has zigzag edges at the top and bottom. Seams between surfaces are torn. The Google rating is a round kraft sticker with a dashed ring.

## Components

### Buttons
- **Shape:** a pill, 56px tall (48px in the mobile bar), with Anton capitals and an optional icon on the left. Labels never end in an arrow.
- **Primary:** Tomato with white type on paper and kraft. On red the primary turns cream with espresso type.
- **Hover / Press:** hover lifts the button 2px and turns it −1.5°. Press responds on touch-down by scaling to 0.97. Focus shows a 3px ink outline on light grounds and a cream outline on red.
- **Outline:** a 2px espresso ring on paper and kraft, and a cream ring on red. The header's phone button is cream.

### Fields
- **Inputs:** cream, with a 1.5px Field Edge border and 12px corners. They are at least 52px tall with text of at least 16px, and the label sits above.
- **Segment:** a Sand track whose selected cell is tomato with white text.
- **Quantity:** a 48px outlined "−" and a tomato "+" that turns 90° on hover.

### Receipt (signature)
Cream with a zigzag top and bottom, tilted, with dashed separators. On the home page it holds today's status and the Ofenplan wait. In the order flow (from 1024px) it holds the cart, its total in tomato poster type, and the next-step button.

### Page Head
The hero's language for subpages. Breadcrumbs, then the H1 in the hand font with its marked word in Anton capitals as a block, the gold scribble underline, the lead and the page's own controls. With a cut-out (`art`), desktop splits 7:5 and the cut-out bleeds off the right edge; mobile stacks H1, underline, cut-out, then the rest. The cut-out rolls in once (pizza) or slides in (plate); the tomatoes drop in after it. Cut-outs are decorative (`alt=""`) because the H1 already says what there is.

### Taped Print
A photo inside a 10px Print White border, tilted with `--tilt` and held by a strip of tape. Hover (pointer devices only) straightens and lifts the print.

### Menu Sheet
The menu stays a list, never a grid. Each dish name in Title weight is followed by a dotted leader and the price on the right; the description and allergens follow in Second Espresso. Categories are headed by Anton titles over a 2px espresso rule.

### Oven Arch (signature)
On "how to order" the arch draws itself in cream lines with an ember glow, and three discs roll in. On the status page it is solid: Roast masonry with Crust brick lines and an ember fire. The guest's disc is gold with an Anton initial, waiting orders are Crust discs, and the disc in the oven is cream with a gold rim.

### Mouse Interaction
Exactly one: in the hero (fine pointers, motion allowed) the cut-out pizza tilts toward the pointer and the tomatoes drift, throttled with requestAnimationFrame.

## Do's and Don'ts

### Do:
- **Do** put everything that is read or tapped on cream paper in espresso.
- **Do** join surfaces with torn edges and pin paper with tape.
- **Do** keep one poster word per page and use the hand font for notes with an arrow.
- **Do** keep links on kraft espresso with a tomato underline.
- **Do** tilt paper by small, differing amounts (0.5–2.2°).
- **Do** keep the menu a list with dotted leaders.

### Don't:
- **Don't** set red text on kraft or lighten the Pomodoro surface.
- **Don't** use grey boxes, rounded SaaS cards, glows, glass or gradient decoration.
- **Don't** use Bodoni Moda for anything but the name. The site's Bodoni file (`bodoni-moda-wortmarke.woff2`) holds only the glyphs of "La Belle Vallée"; other text set in it falls back to Didot or Times.
- **Don't** add a second giant word, or an uppercase kicker above a headline.
- **Don't** use stock photos of people, or a pizza in foil.
- **Don't** put an arrow after button labels or join meta lines with mid-dots.
