/**
 * Bestellablauf (Briefing C9.2): Pizzen aussuchen → Warenkorb und Abholzeit → Ihre Angaben → Bezahlen.
 * Ohne JavaScript bleibt alles ein Formular auf einer Seite (POST /api/order).
 * Der Knopf heißt in jedem Schritt so, wie der nächste Schritt heißt.
 */
import { orderBackend } from '@/lib/orders';
import type { CartItem, OrderDraft } from '@/lib/orders/types';
import { estimateQueue } from '@/lib/ofen';
import { toHHMM, toMin, zoned } from '@/lib/hours-core';
import { clock, data, fill, money, pluralPick } from './data';
import { orderingState, pickupSlots, type OrderingState } from './ordering';
import { cartSheet } from './cart-sheet';

const form = document.querySelector<HTMLFormElement>('[data-order-form]');
if (form) void init(form);

const DRAFT_KEY = 'lbv-order-form-v1';

async function init(form: HTMLFormElement) {
  const d = data();
  const S = JSON.parse(form.dataset.strings || '{}') as Record<string, string>;
  const backend = await orderBackend(d.orderingMode, d.ofen, S.payPath);
  const demo = backend.demo;
  const $ = <T extends Element>(sel: string, el: ParentNode = form) => el.querySelector<T>(sel)!;
  const $$ = <T extends Element>(sel: string, el: ParentNode = form) => [...el.querySelectorAll<T>(sel)];

  const steps = $$<HTMLElement>('[data-step]');
  const markers = $$<HTMLElement>('[data-step-marker]', document);
  const dishes = $$<HTMLElement>('[data-dish]');
  const next = $<HTMLButtonElement>('[data-next]');
  const back = $<HTMLButtonElement>('[data-back]');
  const barSum = $<HTMLElement>('[data-bar-sum]');
  const errors = $<HTMLElement>('[data-order-errors]');
  const asap = $<HTMLInputElement>('[data-asap]');
  const later = $<HTMLInputElement>('[data-later]');
  const asapLabel = $<HTMLElement>('[data-asap-label]');
  const asapLocked = $<HTMLElement>('[data-asap-locked]');
  const timeField = $<HTMLElement>('[data-time-field]');
  const time = $<HTMLSelectElement>('#pickup-time');
  const maxHint = $<HTMLElement>('[data-max-hint]');
  const max = d.ofen.maxPizzasPerOrder;
  const sheet = cartSheet(form);
  let step = 0;
  let state: OrderingState | null = null;
  $<HTMLInputElement>('[data-ts]').value = String(Date.now());

  form.classList.add('is-wizard');

  /* ---------- Entwurf: übersteht den Weg zur Zahlung und zurück ---------- */
  function saveDraft() {
    try {
      const fd = Object.fromEntries([...new FormData(form).entries()].filter(([k]) => k !== 'consent' && k !== 'ts'));
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(fd));
    } catch {
      /* ignorieren */
    }
  }
  function restoreDraft() {
    try {
      const fd = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null') as Record<string, string> | null;
      if (!fd) return;
      for (const [k, v] of Object.entries(fd)) {
        const el = form.elements.namedItem(k);
        if (el instanceof RadioNodeList) {
          for (const r of el) if (r instanceof HTMLInputElement) r.checked = r.value === v;
        } else if (el instanceof HTMLInputElement || el instanceof HTMLSelectElement) el.value = v;
      }
    } catch {
      /* ignorieren */
    }
  }
  restoreDraft();

  /* ---------- Warenkorb ---------- */
  function cart(): CartItem[] {
    return dishes
      .map((li) => {
        const qty = Number(li.querySelector<HTMLInputElement>('.qty__input')?.value || 0);
        return {
          id: li.dataset.id!,
          name: li.dataset.name!,
          qty: Number.isFinite(qty) ? Math.max(0, Math.floor(qty)) : 0,
          unitPrice: Number(li.dataset.price || 0),
          oven: li.dataset.oven === '1',
          wish: li.querySelector<HTMLInputElement>('[data-wish] input')?.value.trim() || undefined,
        };
      })
      .filter((i) => i.qty > 0);
  }
  const pizzasOf = (c: CartItem[]) => c.filter((i) => i.oven).reduce((n, i) => n + i.qty, 0);
  const totalOf = (c: CartItem[]) => c.reduce((s, i) => s + i.qty * i.unitPrice, 0);

  function renderCart() {
    const c = cart();
    const pizzas = pizzasOf(c);
    const items = c.reduce((n, i) => n + i.qty, 0);
    const n = pizzas || items;
    barSum.textContent = pluralPick(d.intl, n, { zero: S.barZero, one: S.barOne, other: S.barOther }).replace('{sum}', money(d.intl, totalOf(c)));
    // Höchstmenge (Briefing G2): bei {max} Pizzen sperren die Plus-Knöpfe der Ofen-Gerichte, der Hinweis nennt das Telefon
    maxHint.hidden = pizzas < max;
    for (const li of dishes) {
      if (li.dataset.oven !== '1') continue;
      const inc = li.querySelector<HTMLButtonElement>('[data-inc]');
      if (inc) inc.disabled = pizzas >= max;
    }
    // Kurzliste: ab 1024 px in der Seitenspalte, am Handy im Blatt der Leiste
    const barList = $<HTMLElement>('[data-bar-list]');
    barList.hidden = c.length === 0;
    barList.replaceChildren(
      ...c.map((i) => {
        const li = document.createElement('li');
        const nm = document.createElement('span');
        nm.textContent = `${i.qty} × ${i.name}`;
        const am = document.createElement('span');
        am.textContent = money(d.intl, i.qty * i.unitPrice);
        li.append(nm, am);
        return li;
      }),
    );
    sheet.refresh(c.length);
    const list = $<HTMLElement>('[data-cart-list]');
    $<HTMLElement>('[data-cart-empty]').hidden = c.length > 0;
    $<HTMLElement>('[data-cart-total-row]').hidden = c.length === 0;
    $<HTMLElement>('[data-cart-total]').textContent = money(d.intl, totalOf(c));
    list.innerHTML = '';
    for (const i of c) {
      const li = document.createElement('li');
      li.className = 'cart__item';
      const main = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = `${i.qty} × ${i.name}`;
      main.append(strong);
      if (i.wish) {
        const w = document.createElement('p');
        w.className = 'hint';
        w.textContent = `${S.wish}: ${i.wish}`;
        main.append(w);
      }
      const amount = document.createElement('span');
      amount.className = 'tabular';
      amount.textContent = money(d.intl, i.qty * i.unitPrice);
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'cart__rm';
      rm.setAttribute('aria-label', fill(S.remove, { name: i.name }));
      rm.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
      rm.addEventListener('click', () => {
        const input = form.querySelector<HTMLInputElement>(`#qty_${CSS.escape(i.id)}`);
        if (input) {
          input.value = '0';
          input.dispatchEvent(new Event('change'));
        } else update();
      });
      li.append(main, amount, rm);
      list.append(li);
    }
  }

  /* ---------- Mengenwahl − 1 + ---------- */
  for (const li of dishes) {
    const input = li.querySelector<HTMLInputElement>('.qty__input');
    if (!input) continue;
    const wish = li.querySelector<HTMLDetailsElement>('[data-wish]');
    const set = (v: number) => {
      // Ofen-Gerichte zusammen höchstens {max}; Getränke und Desserts zählen nicht
      const room = li.dataset.oven === '1' ? max - (pizzasOf(cart()) - Number(input.value || 0)) : 99;
      input.value = String(Math.max(0, Math.min(room, v)));
      if (wish) wish.hidden = Number(input.value) === 0;
      li.toggleAttribute('data-chosen', Number(input.value) > 0);
      update();
    };
    li.querySelector('[data-inc]')?.addEventListener('click', () => set(Number(input.value || 0) + 1));
    li.querySelector('[data-dec]')?.addEventListener('click', () => {
      set(Number(input.value || 0) - 1);
      // Bei 0 verschwinden „−“ und Zahl: Fokus bleibt am „+“ statt im Nichts
      if (Number(input.value) === 0) li.querySelector<HTMLButtonElement>('[data-inc]')?.focus();
    });
    input.addEventListener('change', () => set(Number(input.value || 0)));
    if (wish) wish.hidden = Number(input.value || 0) === 0;
    li.toggleAttribute('data-chosen', Number(input.value || 0) > 0);
    wish?.querySelector('input')?.addEventListener('input', () => {
      saveDraft();
      renderCart();
    });
  }

  /* ---------- Abholzeit ---------- */
  let autoLater = false;
  function refreshPickup() {
    const now = demo ? demo.source.now() : Date.now();
    const est = demo ? demo.source.estimateNew() : estimateQueue([], d.ofen);
    state = orderingState(d, new Date(), est, demo?.source.simulateOpen);
    const z = zoned(new Date(now), d.tz);
    const range = `${est.range[0]}–${est.range[1]}`;
    asapLabel.textContent = fill(S.asap, { min: range });
    const asapOk = state.kind === 'open';
    asap.disabled = !asapOk;
    asapLocked.hidden = asapOk || state.kind === 'closed';
    // Automatisch auf „Später“ gestellt (Ofen voll, geschlossen)? Sobald es wieder geht, zurück auf „So schnell wie möglich“.
    if (!asapOk && asap.checked) {
      later.checked = true;
      autoLater = true;
    } else if (asapOk && autoLater && later.checked) {
      asap.checked = true;
      autoLater = false;
    }
    let times: string[];
    if (demo?.source.simulateOpen && state.kind !== 'paused') {
      const start = Math.ceil((z.minutes + est.waitMinutes) / 15) * 15;
      times = Array.from({ length: 12 }, (_, i) => start + i * 15)
        .filter((m) => m < 24 * 60)
        .map(toHHMM);
    } else {
      times = pickupSlots(d, z.iso, z.minutes + est.waitMinutes);
    }
    const keep = time.value;
    time.innerHTML = `<option value="">${S.timeChoose}</option>` + times.map((t) => `<option value="${t}">${t}</option>`).join('');
    if (times.includes(keep)) time.value = keep;
    if (!times.length) time.innerHTML = `<option value="">${S.noSlots}</option>`;
    timeField.hidden = asap.checked;
    void toMin;
  }
  asap.addEventListener('change', () => {
    timeField.hidden = asap.checked;
    saveDraft();
  });
  later.addEventListener('change', () => {
    autoLater = false;
    timeField.hidden = asap.checked;
    saveDraft();
  });
  document.addEventListener('lbv:wait', refreshPickup);
  const demoOpen = document.querySelector<HTMLInputElement>('[data-demo-open]');
  if (demoOpen && demo) {
    demoOpen.checked = demo.source.simulateOpen;
    demoOpen.addEventListener('change', () => {
      demo.source.setSimulateOpen(demoOpen.checked);
      document.dispatchEvent(new Event('lbv:demo-open'));
      refreshPickup();
    });
  }

  /* ---------- Schritte ---------- */
  const labels = [S.toCart, S.toDetails, S.pay];
  function show(i: number, focus = true) {
    step = i;
    steps.forEach((s, k) => s.toggleAttribute('data-active', k === i));
    markers.forEach((m, k) => {
      m.toggleAttribute('aria-current', k === i);
      if (k === i) m.setAttribute('aria-current', 'step');
      m.toggleAttribute('data-done', k < i);
      const sr = m.querySelector('[data-step-sr]');
      if (sr) sr.textContent = k === i ? ` ${S.stepCurrent}` : k < i ? ` ${S.stepDone}` : '';
    });
    next.textContent = labels[i];
    back.hidden = i === 0;
    errors.hidden = true;
    if (i === 1) refreshPickup();
    if (focus) {
      const h = steps[i].querySelector<HTMLElement>('h2');
      h?.setAttribute('tabindex', '-1');
      steps[i].scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      h?.focus({ preventScroll: true });
    }
  }

  function fieldError(name: string, bad: boolean) {
    const f = form.querySelector<HTMLElement>(`[data-field="${name}"]`);
    if (!f) return;
    f.toggleAttribute('data-invalid', bad);
    f.querySelector('input, select')?.setAttribute('aria-invalid', String(bad));
  }

  function validate(i: number): string[] {
    const out: string[] = [];
    if (i === 0) {
      const c = cart();
      if (!c.length) out.push(S.errEmpty);
      if (pizzasOf(c) > max) out.push(S.errTooMany);
    }
    if (i === 1) {
      const bad = !asap.checked && !time.value;
      fieldError('time', bad);
      if (bad) out.push(S.errTime);
    }
    if (i === 2) {
      const v = (n: string) => (form.elements.namedItem(n) as HTMLInputElement).value.trim();
      const checks: [string, boolean][] = [
        ['firstName', v('firstName').length >= 1],
        ['phone', v('phone').replace(/[^\d+]/g, '').length >= 6],
        ['email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))],
        ['consent', (form.elements.namedItem('consent') as HTMLInputElement).checked],
      ];
      for (const [n, ok] of checks) {
        fieldError(n, !ok);
        if (!ok) out.push(form.querySelector(`[data-field="${n}"] .error`)?.textContent ?? '');
      }
    }
    return out;
  }

  function showErrors(list: string[]) {
    errors.innerHTML = `<p>${S.errSummary}</p><ul>${list.map((e) => `<li>${e}</li>`).join('')}</ul>`;
    steps[step].prepend(errors);
    errors.hidden = false;
    errors.focus();
  }

  let busy = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const errs = validate(step);
    if (errs.length) return showErrors(errs);
    if (step < 2) return show(step + 1);
    busy = true;
    next.setAttribute('aria-disabled', 'true');
    next.textContent = S.busy;
    const c = cart();
    const draft: OrderDraft = {
      lang: d.lang,
      items: c,
      total: totalOf(c),
      pickup: asap.checked ? 'asap' : time.value,
      firstName: (form.elements.namedItem('firstName') as HTMLInputElement).value.trim(),
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value.trim(),
      email: (form.elements.namedItem('email') as HTMLInputElement).value.trim(),
    };
    saveDraft();
    try {
      const { redirectUrl } = await backend.payments.createPayment(draft);
      location.href = redirectUrl;
    } catch {
      busy = false;
      next.removeAttribute('aria-disabled');
      next.textContent = S.pay;
    }
  });
  back.addEventListener('click', () => show(Math.max(0, step - 1)));
  form.addEventListener('input', saveDraft);

  function update() {
    renderCart();
    saveDraft();
  }

  update();
  refreshPickup();
  show(0, false);
  setInterval(refreshPickup, 15_000);
  void clock;
}
