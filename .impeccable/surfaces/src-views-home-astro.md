---
version: 1
slug: "src-views-home-astro"
primary_target: "src/views/Home.astro"
related_targets: ["src/views/Order.astro","src/views/Status.astro","src/styles/global.css"]
---

Mode: Persuade (home), Operate (order flow, status, table form).

## Direction contract

THESIS: A classic restaurant website, done properly: a large, real food photo across the full width, white ground, dark text, calm order. The first screen says "wood-fired pizza and pasta in Fouhren; order online or call" and nothing else competes. It refuses the cream-and-orange mood page, glowing dots, oversized display headlines and content cut into boxes.

OWN-WORLD: White ground #FFFFFF, light grey bands #F4F3F1 with crisp edges, ink #1C1A19 for text, secondary text #5B5753, one accent: tomato red #A82418 (hover #8F1D13) for actions and links only. Dark full-bleed bands #191817 for the oven, the Ofenplan status and the footer. Schibsted Grotesk 700 for headings at moderate size; Bodoni Moda only for the wordmark and the oven band headline. Small radii (photos 4px, buttons and fields 6px). Hairline rules #E4E2DF separate content; no shadows on content, no cards, no dots, no halos, no grain.

STORY: Within five seconds: pizza from the wood oven and pasta, in Fouhren, open today until a given time, order online for pickup or call 83 44 13. Below the photo a plain info strip answers today's hours, the current pickup wait, the address and the phone. Then: what is on offer, the oven and how the Ofenplan works, the menu, the real room, answers, contact and a table request.

FIRST VIEWPORT: Full-bleed hero photo (about 78svh desktop, 62svh mobile) with a dark gradient at the bottom left; over it the H1 in white Schibsted 700 around 3.25rem, one sentence, today's status as plain text, the red "Online bestellen" and a white outline call button. Directly beneath, the info strip in four columns with hairlines (stacked on mobile). Primary action: `.hero .btn-primary`. Signature: the oven arch drawing in the dark oven band draws itself and the order discs roll in; FAQ answers unfold in height.

FORM: standing exit (the category standard), chosen by the user from the direction question; seed:f06216a0fdda7049; the roll ran degraded (catalog unreachable), so the user chose between grounded candidates and the canon.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
