/**
 * Statusseite „Ihr Platz am Ofen“ mit Demo-Schlange (Briefing C9.3, nur Vorschau-Builds).
 * Rückt die Schlange vor, rollen die Scheiben in 600 ms nach links in den Bogen (nur transform).
 * Zeiten immer als Spanne, auf 5 Minuten gerundet; über der Schätzung: „Es dauert etwas länger. Wir sind dran.“
 */
import { orderBackend } from '@/lib/orders';
import type { OrderStatusView } from '@/lib/orders/types';
import { discSvg, layoutDiscs } from '@/lib/oven-svg';
const DEMO_SPEED = 20; // 1 Demo-Minute = 3 Sekunden (wie src/lib/orders/demo.ts)
import { clock, data, fill, money, pluralPick } from './data';

const page = document.querySelector<HTMLElement>('[data-status-page]');
if (page) void init(page);

async function init(page: HTMLElement) {
  const d = data();
  const S = JSON.parse(page.dataset.strings || '{}') as Record<string, string>;
  const backend = await orderBackend(d.orderingMode, d.ofen, '');
  const demo = backend.demo;
  if (!demo) return;
  const id = new URLSearchParams(location.search).get('o') || demo.source.lastMine();
  if (!id) return;
  const first = await backend.source.getStatus(id);
  if (!first) return;

  const $ = <T extends Element>(sel: string) => page.querySelector<T>(sel)!;
  $<HTMLElement>('[data-noorder]').hidden = true;
  $<HTMLElement>('[data-plan]').hidden = false;
  const cap = page.querySelector<HTMLElement>('[data-sample-caption]');
  if (cap) cap.hidden = true;
  const svg = $<SVGSVGElement>('[data-oven-svg]');
  const layer = svg.querySelector<SVGGElement>('[data-discs]')!;
  layer.innerHTML = '';
  svg.querySelector('desc')!.textContent = '';
  const big = $<HTMLElement>('[data-plan-big]');
  const text = $<HTMLElement>('[data-plan-text]');
  const live = $<HTMLElement>('[data-plan-live]');

  // Mehlbrett: Bestellnummer, Positionen, Summe
  $<HTMLElement>('[data-plan-nr]').textContent = first.nr;
  const items = $<HTMLElement>('[data-plan-items]');
  for (const i of first.draft.items) {
    const li = document.createElement('li');
    li.className = 'cart__item';
    const a = document.createElement('div');
    const s = document.createElement('strong');
    s.textContent = `${i.qty} × ${i.name}`;
    a.append(s);
    if (i.wish) {
      const w = document.createElement('p');
      w.className = 'hint';
      w.textContent = `${S.wish}: ${i.wish}`;
      a.append(w);
    }
    const b = document.createElement('span');
    b.className = 'tabular';
    b.textContent = money(d.intl, i.qty * i.unitPrice);
    li.append(a, b);
    items.append(li);
  }
  $<HTMLElement>('[data-plan-total]').textContent = money(d.intl, first.draft.total);

  let lastAnnounce = '';
  function render(v: OrderStatusView) {
    const time = clock(d.intl, d.tz, v.readyAt);
    // große Zeile und Satz
    let bigText = '';
    let sentence = '';
    if (v.stage === 'waiting') {
      bigText = pluralPick(d.intl, v.ahead, { zero: S.aheadZero, one: S.aheadOne, other: S.aheadOther });
      sentence = fill(S.waitText, { m: v.untilOven ? `${v.untilOven[0]}–${v.untilOven[1]}` : '5–10', time });
    } else if (v.stage === 'baking') {
      bigText = S.baking;
      sentence = fill(S.bakingText, { time });
    } else {
      bigText = S.ready;
      sentence = fill(S.readyText, { nr: v.nr });
    }
    if (v.late) sentence = S.late;
    if (big.textContent !== bigText) big.textContent = bigText;
    if (text.textContent !== sentence) text.textContent = sentence;
    page.dataset.stage = v.stage;
    // Ansage nur bei Änderung des Stands oder der Zahl davor
    const announce = `${bigText} ${sentence}`;
    if (announce !== lastAnnounce) {
      live.textContent = announce;
      lastAnnounce = announce;
    }
    // Stufenleiste: Häkchen und Text, nicht nur Farbe
    const order = ['paid', 'waiting', 'baking', 'ready'];
    const cur = order.indexOf(v.stage);
    for (const li of page.querySelectorAll<HTMLElement>('[data-stage]')) {
      const k = order.indexOf(li.dataset.stage!);
      li.dataset.state = k < cur || (k === cur && v.stage === 'ready') ? 'done' : k === cur ? 'now' : 'todo';
      if (k === cur) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
      const sr = li.querySelector('[data-stage-sr]');
      if (sr) sr.textContent = li.dataset.state === 'done' ? ` (${S.stageDone})` : li.dataset.state === 'now' ? ` (${S.stageNow})` : '';
    }
    // Scheiben: vorhandene bewegen, neue einrollen, alte ausblenden
    const pos = layoutDiscs(v.discs, v.initial);
    const seen = new Set<string>();
    for (const p of pos) {
      seen.add(p.id);
      let g = layer.querySelector<SVGGElement>(`[data-id="${CSS.escape(p.id)}"]`);
      if (!g) {
        layer.insertAdjacentHTML('beforeend', discSvg({ ...p, x: p.kind === 'more' ? p.x : 380 }));
        g = layer.lastElementChild as SVGGElement;
        void g.getBoundingClientRect();
      } else if (p.kind === 'more') {
        const t = g.querySelector('text');
        if (t && p.label) t.textContent = p.label;
      }
      g.classList.toggle('pdisc--oven', p.kind === 'oven');
      g.style.transform = `translate(${p.x}px,${p.y}px)`;
      g.style.opacity = p.hidden ? '0' : '1';
      const c = g.querySelector('circle');
      if (c && p.kind === 'oven') {
        c.setAttribute('fill', '#F6F5F3');
        c.setAttribute('stroke', '#E2564B');
        c.setAttribute('stroke-width', '2');
        c.setAttribute('r', '16');
      }
    }
    for (const g of layer.querySelectorAll<SVGGElement>('[data-id]')) {
      if (!seen.has(g.dataset.id!)) {
        g.style.opacity = '0';
        g.style.transform += ' translate(-30px, -20px)';
        setTimeout(() => g.remove(), 650);
      }
    }
    const inOven = v.discs.filter((x) => x.stage === 'baking').length;
    svg.querySelector('desc')!.textContent = fill(S.ovenDesc, { inOven, ahead: v.ahead });
  }

  render(first);

  const tick = async () => {
    const v = await backend.source.getStatus(id);
    if (v) render(v);
  };
  // „alle 20 Sekunden“ in Demo-Zeit: bei 1 Minute = 3 Sekunden also jede Sekunde
  let timer = 0;
  const schedule = () => {
    clearInterval(timer);
    timer = window.setInterval(tick, demo.source.speed > 1 ? Math.round(20_000 / demo.source.speed) : 20_000);
  };
  schedule();

  // Vorführleiste (Briefing C9 „Technik und Demo“)
  const bar = document.querySelector<HTMLElement>('[data-demo-bar]');
  if (bar) {
    bar.hidden = false;
    document.body.classList.add('has-demo-bar');
    const speedBtn = bar.querySelector<HTMLButtonElement>('[data-demo="speed"]')!;
    const syncSpeed = () => {
      const fast = demo.source.speed > 1;
      speedBtn.setAttribute('aria-pressed', String(fast));
      speedBtn.textContent = fast ? S.speed : S.realtime;
    };
    syncSpeed();
    const insertBtn = bar.querySelector<HTMLButtonElement>('[data-demo="insert"]')!;
    bar.addEventListener('click', async (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-demo]');
      if (!btn) return;
      const a = btn.dataset.demo;
      if (a === 'next') demo.source.demoNext();
      if (a === 'forward') demo.source.demoForward(5);
      if (a === 'insert') demo.source.demoInsert(id);
      if (a === 'reset') demo.source.demoReset();
      if (a === 'speed') {
        demo.source.setSpeed(demo.source.speed > 1 ? 1 : DEMO_SPEED);
        syncSpeed();
        schedule();
      }
      await tick();
      const v = await backend.source.getStatus(id);
      insertBtn.disabled = v?.stage !== 'waiting';
    });
    insertBtn.disabled = first.stage !== 'waiting';
  }
}
