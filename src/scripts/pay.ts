/** Demo-Zahlung: Erfolg simulieren, fehlschlagen lassen, abbrechen (Briefing C9.2 Schritt 4) */
import { orderBackend } from '@/lib/orders';
import { data, money } from './data';

const el = document.querySelector<HTMLElement>('[data-pay]');
if (el) void init(el);

async function init(el: HTMLElement) {
  const d = data();
  const S = JSON.parse(el.dataset.strings || '{}') as Record<string, string>;
  const backend = await orderBackend(d.orderingMode, d.ofen, location.pathname);
  const id = new URLSearchParams(location.search).get('p') || backend.demo?.payments.current()?.id || '';
  const pay = id ? await backend.payments.getPayment(id) : null;
  if (!pay || pay.status === 'paid' || pay.status === 'canceled') return;
  el.querySelector<HTMLElement>('[data-pay-missing]')!.hidden = true;
  el.querySelector<HTMLElement>('[data-pay-open]')!.hidden = false;
  const list = el.querySelector<HTMLElement>('[data-pay-items]')!;
  for (const i of pay.draft.items) {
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
    list.append(li);
  }
  el.querySelector<HTMLElement>('[data-pay-total]')!.textContent = money(d.intl, pay.draft.total);
  el.querySelector<HTMLElement>('[data-pay-pickup]')!.textContent = pay.draft.pickup === 'asap' ? S.asap : pay.draft.pickup;
  const failed = el.querySelector<HTMLElement>('[data-pay-failed]')!;
  if (pay.status === 'failed') {
    failed.textContent = S.failed;
    failed.hidden = false;
  }
  let busy = false;
  el.querySelector('[data-pay-success]')!.addEventListener('click', async () => {
    if (busy || !backend.demo) return;
    busy = true;
    backend.demo.payments.simulate(id, 'paid');
    // Zahlung immer beim Anbieter nachlesen, nie dem Rückweg glauben (Phase 2: Mollie)
    const check = await backend.payments.getPayment(id);
    if (check?.status !== 'paid') {
      busy = false;
      return;
    }
    const { id: orderId } = await backend.source.placeOrder(check.draft);
    backend.demo.payments.clear();
    try {
      sessionStorage.removeItem('lbv-order-form-v1');
    } catch {
      /* ignorieren */
    }
    location.href = `${S.statusPath}?o=${encodeURIComponent(orderId)}`;
  });
  el.querySelector('[data-pay-fail]')!.addEventListener('click', () => {
    backend.demo?.payments.simulate(id, 'failed');
    failed.textContent = S.failed;
    failed.hidden = false;
    failed.focus?.();
  });
  el.querySelector('[data-pay-cancel]')!.addEventListener('click', () => {
    backend.demo?.payments.simulate(id, 'canceled');
    location.href = S.orderPath;
  });
}
