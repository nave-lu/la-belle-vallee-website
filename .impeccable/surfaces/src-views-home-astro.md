---
version: 1
slug: "src-views-home-astro"
primary_target: "src/views/Home.astro"
related_targets: ["src/views/Order.astro","src/views/OrderStatus.astro","src/styles/global.css"]
---

Mode: Persuade (home), Operate (order flow, status, table form).

## Direction contract

THESIS: A classic restaurant website, done properly: a large, real food photo across the full width, white ground, dark text, calm order. The first screen says "wood-fired pizza and pasta in Fouhren; order online or call" and nothing else competes. It refuses the cream-and-orange mood page, glowing dots, oversized display headlines and content cut into boxes.

OWN-WORLD: White ground #FFFFFF, light grey bands #F4F3F1 with crisp edges, ink #1C1A19 for text, secondary text #5B5753, one accent: tomato red #A82418 (hover #8F1D13) for actions and links only. Dark full-bleed bands #191817 for the oven, the Ofenplan status and the footer. Schibsted Grotesk 700 for headings at moderate size; Bodoni Moda only for the wordmark and for headlines on dark grounds (Briefing C3): both headlines of the oven band ("Vier Minuten im Holzofen", "So bestellen Sie online"), the Ofenplan status and the 404, always at a fixed optical size (opsz 28) so the hairlines hold on dark. Small radii (photos 4px, buttons and fields 6px). Hairline rules #E4E2DF separate content; no shadows on content, no cards, no dots, no halos, no grain. Groups (forms, order steps) stand open on white under a 2px ink rule; the only contained surfaces are the dark cart bar of the order flow and the white board on the dark status band (Briefing C9.3). The offer is one large pizza photo with two smaller ones (pasta, dining room), never a row of equal tiles or a carousel. The real dining-room photo breaks out to the right edge.

STORY: Within five seconds: pizza from the wood oven and pasta, in Fouhren, open today until a given time, order online for pickup or call 83 44 13. Below the photo a plain info strip answers today's hours, the current pickup wait, the address and the phone. Then: what is on offer, the oven and how the Ofenplan works, the menu, the real room, answers, contact and a table request.

FIRST VIEWPORT: Desktop: full-bleed hero photo (about 72svh) with a dark gradient at the bottom left; over it the H1 in white Schibsted 700 around 3.25rem, one sentence, the red "Online bestellen" and a white outline call button. Mobile (adapted, cited): the photo sits above the text at 4:3 and the H1, sentence and buttons stand on white, because PRODUCT.md's reader is a 70-year-old regular on a phone and text over a busy photo at 390px fails that reader. Today's status moved out of the hero into the first column of the info strip, labelled "Öffnungszeiten", so the hero carries one message and one action; the strip sits directly beneath the photo, four columns with hairlines on desktop, stacked on mobile. Primary action: `.hero .btn-primary`. Signature: the oven arch drawing in the dark oven band draws itself and the order discs roll in; FAQ answers unfold in height.

FORM: standing exit (the category standard), chosen by the user from the direction question; seed:f06216a0fdda7049; the roll ran degraded (catalog unreachable), so the user chose between grounded candidates and the canon.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
