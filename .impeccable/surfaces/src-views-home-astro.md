---
version: 1
slug: "src-views-home-astro"
primary_target: "src/views/Home.astro"
related_targets: ["src/views/Order.astro","src/views/OrderStatus.astro","src/views/NotFound.astro","src/components/PageHead.astro","src/styles/global.css"]
---

Mode: Persuade (home), Operate (order flow, status, table form).

## Direction contract

THESIS: The pizzeria's own pizza box, made readable. Tomato red, brown kraft and cream order slips; one giant poster word says what there is, and a real cut-out pizza lies across it. Handwritten notes with drawn arrows point at things the way the chef would. It refuses the generic white restaurant template of round three, grey boxes, standard buttons and "AI" gloss (glows, glass, gradient decoration).

OWN-WORLD: Pomodoro #CF3A26 as the loud surface (header, hero, how-to-order, FAQ, status, 404), darkened only by grain and shading. Kraft #D2AC80 with a drawn fibre texture as the ground of the quiet sections and of every subpage. Cream #FFF8EE sheets for everything read or tapped: menu, receipt, form, order steps, legal text. Espresso #24160E for ink and the footer. Gold #F2B544 for strokes and highlights on red. Anton capitals for the one poster word, headlines and pill buttons; Caveat Brush for the hand lead and notes; Bodoni Moda only for the wordmark; Schibsted Grotesk for text, prices and fields. Photos as taped prints, slightly tilted; torn 18px edges between surfaces; a zigzag receipt for today's wait and for the cart. Red text never on kraft.

STORY: Within five seconds: wood-oven pizza ("HOLZUEWEN"), in Fouhren, order online or call 83 44 13, and the receipt shows whether it is open and how long the wait is. Then a ticker with the offer, the collage of what there is (pizza, pasta, the real dining room), the menu excerpt, the oven note, how the Ofenplan works, the real room, answers, contact and a table request.

FIRST VIEWPORT: Desktop: the H1 sets "Pizza aus dem" in hand script, then the giant Anton word, then "zu Furen." with a gold hand-drawn underline. The lead follows, then a cream "Online bestellen" pill and a cream outline call pill. The cut-out pizza bleeds off the right edge with two tomatoes, and the receipt is pinned below it. Mobile: H1, underline, pizza, lead, buttons, receipt; the fixed order bar appears after the hero. Primary action: `.hero .btn-primary`. Signature: the Ofenplan (receipt wait, oven arch, status page). Scroll idea: the pizza turns as the hero leaves, the ticker runs only with the scroll, and the arch draws itself once. Mouse interaction: the pizza tilts toward the pointer.

FORM: pinned by the user's two reference images (tomato-red pizza poster; kraft bakery ad), seed:19bf60bdef250214; the concept roll ran degraded (catalog unreachable), so the direction comes from the references, not from a rolled candidate.

FINISH: detector clean on the rendered home, order, menu, table, status and 404 pages; npm run check green; screenshots at 390, 768 and 1440 reviewed; DESIGN.md and .impeccable/design.json rewritten; cut-outs and new fonts listed in src/assets/CREDITS.md.
