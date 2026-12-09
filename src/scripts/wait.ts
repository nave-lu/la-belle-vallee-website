/** Wartezeit-Anzeige mit der Demo-Schlange (nur Vorschau-Builds, Briefing C9.1) */
import { sharedDemoSource } from '@/lib/orders/demo';
import { data } from './data';
import { orderingState, stateLines } from './ordering';

const d = data();
const source = sharedDemoSource(d.ofen);

function render() {
  const est = source.estimateNew();
  const st = orderingState(d, new Date(), est, source.simulateOpen);
  const { line, sub } = stateLines(d, st);
  for (const el of document.querySelectorAll<HTMLElement>('[data-wait]')) {
    el.dataset.state = st.kind;
    const l = el.querySelector<HTMLElement>('[data-wait-line]');
    const a = el.querySelector<HTMLElement>('[data-wait-ahead]');
    if (l && l.textContent !== line) l.textContent = line;
    if (a) {
      a.hidden = !sub;
      if (sub && a.textContent !== sub) a.textContent = sub;
    }
  }
  document.dispatchEvent(new CustomEvent('lbv:wait', { detail: { state: st, source } }));
}

render();
setInterval(() => {
  void source.getQueue().then(render);
}, 3000);
document.addEventListener('lbv:demo-open', render);
