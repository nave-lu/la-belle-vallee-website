/**
 * Worker für La Belle Vallée (Standard 1, 10, 12; Briefing C9, G1).
 *
 * Statische Seiten liefert Cloudflare direkt aus dist/ (mit public/_headers). Nur /api/* und /admin/*
 * laufen zuerst durch diesen Worker (run_worker_first in wrangler.jsonc).
 *
 *   POST /api/contact        Tischanfrage: Prüfung, Honeypot, Zeitfalle, Ratenbegrenzung.
 *                            Ohne Mail-Dienst (MAIL_API_KEY fehlt) antwortet die Route im Demo-Modus:
 *                            nichts wird verschickt, die Danke-Seite sagt das (Etappe 5 folgt).
 *   POST /api/order          Bestellung ohne JavaScript (nur Vorschau, Demo): zeigt die Demo-Zahlung.
 *   POST /api/order/pay      Demo-Zahlung ohne JavaScript: Erfolg, Fehlschlag, Abbrechen.
 *   GET  /api/order-status   Statusseite ohne JavaScript: feste Beispielschlange, lädt alle 30 s neu.
 *   /admin/*                 statisch (Seite „Im Aufbau“, data.json), mit noindex und Sicherheits-Headern.
 *
 * Die Bestell-Routen sind öffentlich (Besucher bestellen ohne Konto) – anders als die Admin-Routen
 * aus Standard 13.2, die in Etappe 6 eine Sitzung verlangen. Texte nimmt der Worker aus den
 * gebauten Seiten selbst (data-strings), damit es genau eine Textquelle gibt.
 * Phase 2: SupabaseOrderSource und MollieProvider ersetzen die Demo hinter denselben Schnittstellen.
 */
import { intlLocale, isLang, path, type Lang } from '../src/i18n/config';
import menuData from '../src/data/menu.json';
import ofen from '../src/data/ofen.json';
import { ovenSvg, type DiscIn } from '../src/lib/oven-svg';

interface RateLimit {
  limit(o: { key: string }): Promise<{ success: boolean }>;
}
export interface Env {
  ASSETS: { fetch(req: Request | string): Promise<Response> };
  SITE_ENV?: string;
  MAIL_API_KEY?: string;
  MAIL_FROM?: string;
  MAIL_TO_RESERVATION?: string;
  CONTACT_LIMIT?: RateLimit;
}

const DEMO_MS_PER_MIN = 3000; // 1 Demo-Minute = 3 echte Sekunden (Briefing C9)

/* ------------------------------------------------------------------
   Hilfen
------------------------------------------------------------------- */
let headerCache: Record<string, Record<string, string>> | null = null;
async function securityHeaders(env: Env, origin: string): Promise<Record<string, string>> {
  if (!headerCache) {
    try {
      const res = await env.ASSETS.fetch(new Request(`${origin}/_app/headers.json`));
      headerCache = res.ok ? await res.json() : {};
    } catch {
      headerCache = {};
    }
  }
  return headerCache?.html ?? {};
}

async function finish(env: Env, req: Request, res: Response, extra: Record<string, string> = {}): Promise<Response> {
  const out = new Response(res.body, res);
  const h = await securityHeaders(env, new URL(req.url).origin);
  for (const [k, v] of Object.entries(h)) out.headers.set(k, v);
  for (const [k, v] of Object.entries(extra)) out.headers.set(k, v);
  return out;
}

const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function fill(tpl: string, vars: Record<string, string | number>): string {
  return tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

async function readForm(req: Request): Promise<{ data: Record<string, string>; json: boolean }> {
  const type = req.headers.get('content-type') ?? '';
  if (type.includes('application/json')) {
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    return { data: Object.fromEntries(Object.entries(body).map(([k, v]) => [k, String(v ?? '')])), json: true };
  }
  const fd = await req.formData();
  const data: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (typeof v === 'string') data[k] = v;
  return { data, json: false };
}

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const redirect = (to: string) => new Response(null, { status: 303, headers: { location: to, 'cache-control': 'no-store' } });

function sameOrigin(req: Request): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true; // Formular ohne JavaScript aus älteren Browsern
  return origin === new URL(req.url).origin;
}

async function page(env: Env, req: Request, p: string): Promise<Response> {
  return env.ASSETS.fetch(new Request(new URL(p, req.url).toString(), { method: 'GET' }));
}

function money(lang: Lang, v: number): string {
  return new Intl.NumberFormat(intlLocale(lang), { style: 'currency', currency: 'EUR' }).format(v);
}
function clock(lang: Lang, ms: number): string {
  return new Intl.DateTimeFormat(intlLocale(lang), { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Luxembourg', hourCycle: 'h23' }).format(ms);
}
function plural(lang: Lang, n: number, forms: { zero: string; one: string; other: string }): string {
  if (n === 0) return fill(forms.zero, { n });
  return fill(new Intl.PluralRules(intlLocale(lang)).select(n) === 'one' ? forms.one : forms.other, { n });
}

/* ------------------------------------------------------------------
   Tischanfrage (Briefing G1, Standard 10)
------------------------------------------------------------------- */
interface ReservationErrors {
  [field: string]: true;
}
function validateReservation(d: Record<string, string>, today: string): ReservationErrors {
  const e: ReservationErrors = {};
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(d.date ?? '') ? d.date : '';
  if (!iso) e.date = true;
  else {
    const max = new Date(Date.parse(today + 'T12:00:00Z') + 60 * 864e5).toISOString().slice(0, 10);
    if (iso < today || iso > max || new Date(iso + 'T12:00:00Z').getUTCDay() === 2) e.date = true;
  }
  if (!/^\d{2}:\d{2}$/.test(d.time ?? '')) e.time = true;
  const persons = Number(d.persons);
  if (!Number.isInteger(persons) || persons < 1 || persons > 30) e.persons = true;
  if (!(d.name ?? '').trim() || (d.name ?? '').length > 120) e.name = true;
  if ((d.phone ?? '').replace(/[^\d]/g, '').length < 6 || (d.phone ?? '').length > 40) e.phone = true;
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = true;
  if ((d.note ?? '').length > 1000) e.note = true;
  if (d.consent !== '1' && d.consent !== 'on' && d.consent !== 'true') e.consent = true;
  return e;
}

/** Formular ohne JavaScript erneut zeigen: Felder markiert, Eingaben stehen noch da */
function refill(res: Response, values: Record<string, string>, errors: Record<string, true>, summarySel: string, summaryHtml: string): Response {
  return new HTMLRewriter()
    .on(summarySel, {
      element(el) {
        el.removeAttribute('hidden');
        el.setInnerContent(summaryHtml, { html: true });
      },
    })
    .on('[data-field]', {
      element(el) {
        const f = el.getAttribute('data-field') ?? '';
        if (errors[f]) el.setAttribute('data-invalid', '');
      },
    })
    .on('input[name]', {
      element(el) {
        const n = el.getAttribute('name')!;
        const type = el.getAttribute('type') ?? 'text';
        if (['hidden', 'submit'].includes(type) || n === 'website') return;
        if (type === 'checkbox' || type === 'radio') {
          if (values[n] != null && (values[n] === el.getAttribute('value') || (type === 'checkbox' && values[n]))) el.setAttribute('checked', '');
          else if (values[n] != null) el.removeAttribute('checked');
          return;
        }
        if (values[n] != null) el.setAttribute('value', values[n]);
      },
    })
    .on('textarea[name]', {
      element(el) {
        const n = el.getAttribute('name')!;
        if (values[n]) el.setInnerContent(values[n]);
      },
    })
    .transform(res);
}

async function contact(req: Request, env: Env): Promise<Response> {
  if (req.method !== 'POST') return json({ ok: false }, 405);
  if (!sameOrigin(req)) return json({ ok: false }, 403);
  const ip = req.headers.get('cf-connecting-ip') ?? 'local';
  if (env.CONTACT_LIMIT) {
    const { success } = await env.CONTACT_LIMIT.limit({ key: `contact:${ip}` });
    if (!success) return json({ ok: false, error: 'rate' }, 429);
  }
  const { data, json: isJson } = await readForm(req);
  const lang: Lang = isLang(data.lang) ? data.lang : 'lb';
  const thanks = path(lang, 'tableThanks');
  // Honeypot und Zeitfalle: Bots bekommen eine freundliche Antwort, aber es passiert nichts.
  // Die Zeitfalle braucht den Zeitstempel aus dem Browser; ohne JavaScript bleibt er leer und
  // es gelten Honeypot und Ratenbegrenzung.
  const ts = Number(data.ts);
  if ((data.website ?? '').trim() || (ts > 0 && Date.now() - ts < 3000)) return isJson ? json({ ok: true }) : redirect(thanks);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Luxembourg' }).format(new Date());
  const errors = validateReservation(data, today);
  if (Object.keys(errors).length) {
    if (isJson) return json({ ok: false, errors: Object.keys(errors) }, 422);
    // Sammelmeldung aus den Feldtexten der Seite selbst (eine Textquelle), Felder markiert, Eingaben bleiben
    const { strings, html } = await readStrings(await page(env, req, path(lang, 'table')), 'data-table-form');
    const items = Object.keys(errors).map((f) => {
      const m = html.match(new RegExp(`data-field="${f}"[^]*?<p class="error" id="([^"]+)"[^>]*>([^<]*)</p>`));
      return m ? `<li><a href="#${esc(m[1].replace(/-err$/, ''))}">${m[2]}</a></li>` : '';
    });
    const summary = `<p>${esc(strings.summary ?? '')}</p><ul>${items.join('')}</ul>`;
    const res = refill(new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }), data, errors, '[data-summary]', summary);
    return new Response(res.body, { status: 422, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  }
  if (!env.MAIL_API_KEY || !env.MAIL_TO_RESERVATION || !env.MAIL_FROM) {
    // Etappe 5: Mail-Dienst steht noch nicht fest [FEHLT — Nave nennt den Dienst]. Demo-Antwort.
    if (env.SITE_ENV === 'live') return isJson ? json({ ok: false, error: 'mail' }, 503) : redirect(`${path(lang, 'table')}#tisch`);
    return isJson ? json({ ok: true, demo: true }) : redirect(thanks);
  }
  // Etappe 5: Versand über den EU-Mail-Dienst (Betreff und Aufbau laut Briefing G1) – hier anschließen.
  return isJson ? json({ ok: false, error: 'mail' }, 503) : redirect(`${path(lang, 'table')}#tisch`);
}

/* ------------------------------------------------------------------
   Bestellung ohne JavaScript (Demo, nur Vorschau)
------------------------------------------------------------------- */
interface Dish {
  id: string;
  category: string;
  name: Record<string, string>;
  price: number | null;
  demoPrice?: number | null;
  oven: boolean | null;
  orderable: boolean;
  hidden: boolean;
  example?: boolean;
}
const DISHES = (menuData as unknown as { dishes: Dish[] }).dishes;
const CATS = (menuData as unknown as { categories: { id: string; oven: boolean }[] }).categories;
const priceOf = (d: Dish, live: boolean) => d.price ?? (live ? null : (d.demoPrice ?? null));
const isOven = (d: Dish) => d.oven ?? CATS.find((c) => c.id === d.category)?.oven ?? false;

interface DemoOrder {
  lang: Lang;
  items: { id: string; qty: number; wish: string }[];
  pickup: string; // 'asap' | HH:MM
  initial: string;
  nr: number;
  t: number;
}
// base64url über UTF-8-Bytes (Namen und Sonderwünsche können Umlaute enthalten)
function encode(o: DemoOrder): string {
  let bin = '';
  for (const b of new TextEncoder().encode(JSON.stringify(o))) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
/** Knopf der Demo-Zahlung wird ohne JavaScript zum Absende-Knopf mit name=action */
function submitButton(el: Element, action: string): void {
  el.setAttribute('type', 'submit');
  el.setAttribute('name', 'action');
  el.setAttribute('value', action);
}
function decode(s: string | null): DemoOrder | null {
  if (!s) return null;
  try {
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))) as DemoOrder;
    if (!isLang(o.lang) || !Array.isArray(o.items)) return null;
    o.items = o.items.filter((i) => DISHES.some((d) => d.id === i.id) && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 99).map((i) => ({ ...i, wish: String(i.wish ?? '').slice(0, 120) }));
    o.initial = String(o.initial ?? '').slice(0, 1) || '·';
    return o.items.length ? o : null;
  } catch {
    return null;
  }
}

function lines(o: DemoOrder, live: boolean) {
  return o.items.map((i) => {
    const d = DISHES.find((x) => x.id === i.id)!;
    const unit = priceOf(d, live) ?? 0;
    return { name: d.name[o.lang] ?? d.name.de, qty: i.qty, wish: i.wish, sum: unit * i.qty, oven: isOven(d) };
  });
}
function itemsHtml(o: DemoOrder, live: boolean, wishLabel: string): { html: string; total: number } {
  const ls = lines(o, live);
  const html = ls
    .map((l) => `<li class="cart__item"><span>${l.qty} × ${esc(l.name)}</span><strong class="tabular">${esc(money(o.lang, l.sum))}</strong>${l.wish ? `<span class="hint">${esc(wishLabel)}: ${esc(l.wish)}</span>` : ''}</li>`)
    .join('');
  return { html, total: ls.reduce((s, l) => s + l.sum, 0) };
}

async function readStrings(res: Response, sel: string): Promise<{ strings: Record<string, string>; html: string }> {
  const html = await res.text();
  const re = new RegExp(`${sel.replace(/[[\]]/g, '\\$&')}[^>]*data-strings="([^"]*)"|data-strings="([^"]*)"[^>]*${sel.replace(/[[\]]/g, '\\$&')}`);
  const m = html.match(re);
  const raw = (m?.[1] ?? m?.[2] ?? '{}').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  return { strings: JSON.parse(raw), html };
}

async function orderPost(req: Request, env: Env): Promise<Response> {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
  if (!sameOrigin(req)) return new Response('Forbidden', { status: 403 });
  const live = env.SITE_ENV === 'live';
  const { data } = await readForm(req);
  const lang: Lang = isLang(data.lang) ? data.lang : 'lb';
  if (live) return redirect(path(lang, 'order')); // Live: ordering.mode = off (Briefing C9)

  const items = DISHES.filter((d) => !d.hidden && d.orderable)
    .map((d) => ({ id: d.id, qty: Math.max(0, Math.min(99, Math.floor(Number(data[`qty_${d.id}`] ?? 0)) || 0)), wish: (data[`wish_${d.id}`] ?? '').trim().slice(0, 120) }))
    .filter((i) => i.qty > 0);
  const ovenCount = items.reduce((s, i) => s + (isOven(DISHES.find((d) => d.id === i.id)!) ? i.qty : 0), 0);
  const errors: Record<string, true> = {};
  if (!items.length) errors.items = true;
  if (ovenCount > ofen.maxPizzasPerOrder) errors.items = true;
  const pickup = data.pickup === 'later' ? data.time ?? '' : 'asap';
  if (pickup !== 'asap' && !/^\d{2}:\d{2}$/.test(pickup)) errors.time = true;
  if (!(data.firstName ?? '').trim()) errors.firstName = true;
  if ((data.phone ?? '').replace(/[^\d]/g, '').length < 6) errors.phone = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? '')) errors.email = true;
  if (!data.consent) errors.consent = true;

  if (Object.keys(errors).length) {
    const { strings, html } = await readStrings(await page(env, req, path(lang, 'order')), 'data-order-form');
    const msgs: string[] = [];
    if (errors.items) msgs.push(ovenCount > ofen.maxPizzasPerOrder ? strings.errTooMany : strings.errEmpty);
    const fieldErr = (f: string) => html.match(new RegExp(`data-field="${f}"[^]*?<p class="error"[^>]*>([^<]*)</p>`))?.[1];
    for (const f of ['time', 'firstName', 'phone', 'email', 'consent']) if (errors[f]) msgs.push(fieldErr(f) ?? '');
    const summary = `<p>${esc(strings.errSummary)}</p><ul>${msgs.map((m) => `<li>${m}</li>`).join('')}</ul>`;
    const res = refill(new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }), data, errors, '[data-order-errors]', summary);
    return new Response(res.body, { status: 422, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
  }

  const order: DemoOrder = {
    lang,
    items,
    pickup,
    initial: (data.firstName ?? '').trim().charAt(0).toUpperCase() || '·',
    nr: 40 + (Math.floor(Date.now() / 1000) % 60),
    t: Date.now(),
  };
  return payPage(req, env, order, false);
}

async function payPage(req: Request, env: Env, o: DemoOrder, failed: boolean): Promise<Response> {
  const { strings, html } = await readStrings(await page(env, req, path(o.lang, 'demoPayment')), 'data-pay');
  const { html: list, total } = itemsHtml(o, false, strings.wish ?? '');
  const token = encode(o);
  const res = new HTMLRewriter()
    .on('[data-pay-missing]', { element: (el) => void el.remove() })
    .on('[data-pay-open]', { element: (el) => void el.removeAttribute('hidden') })
    .on('[data-pay-items]', { element: (el) => void el.setInnerContent(list, { html: true }) })
    .on('[data-pay-total]', { element: (el) => void el.setInnerContent(money(o.lang, total)) })
    .on('[data-pay-pickup]', { element: (el) => void el.setInnerContent(o.pickup === 'asap' ? strings.asap : o.pickup) })
    .on('[data-pay-failed]', {
      element(el) {
        if (!failed) return;
        el.removeAttribute('hidden');
        el.setInnerContent(esc(strings.failed));
      },
    })
    .on('[data-pay-open] .btn-row', {
      element(el) {
        el.tagName = 'form';
        el.setAttribute('method', 'post');
        el.setAttribute('action', '/api/order/pay');
        el.prepend(`<input type="hidden" name="o" value="${esc(token)}">`, { html: true });
      },
    })
    .on('[data-pay-success]', { element: (el) => submitButton(el, 'success') })
    .on('[data-pay-fail]', { element: (el) => submitButton(el, 'fail') })
    .on('[data-pay-cancel]', { element: (el) => submitButton(el, 'cancel') })
    .transform(new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  return new Response(res.body, { status: failed ? 402 : 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

async function payPost(req: Request, env: Env): Promise<Response> {
  if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
  if (!sameOrigin(req) || env.SITE_ENV === 'live') return new Response('Forbidden', { status: 403 });
  const { data } = await readForm(req);
  const o = decode(data.o ?? null);
  if (!o) return redirect(path('lb', 'order'));
  if (data.action === 'cancel') return redirect(path(o.lang, 'order'));
  if (data.action === 'fail') return payPage(req, env, o, true);
  o.t = Date.now(); // ab Zahlung reiht sich die Bestellung ein
  return redirect(`/api/order-status?o=${encode(o)}`);
}

/* Feste Beispielschlange: drei Bestellungen vor Ihnen (2, 1, 4 Pizzen), Ofen läuft in Demo-Zeit */
interface Slot {
  id: string;
  pizzas: number;
  mine: boolean;
}
function demoQueue(o: DemoOrder, now: number) {
  const s = ofen;
  const minutes = (now - o.t) / DEMO_MS_PER_MIN;
  const mineCount = lines(o, false).reduce((n, l) => n + (l.oven ? l.qty : 0), 0);
  const queue: Slot[] = [
    { id: 'a', pizzas: 2, mine: false },
    { id: 'b', pizzas: 1, mine: false },
    { id: 'c', pizzas: 4, mine: false },
    { id: 'me', pizzas: mineCount, mine: true },
  ];
  // Ofengänge nacheinander, beginnend nach der Vorbereitungszeit; jede Pizza in den nächsten freien Platz
  let idx = 0;
  const per = Math.max(1, s.pizzasPerBatch);
  const at = queue.map((q) => {
    const first = Math.floor(idx / per);
    idx += Math.max(0, q.pizzas);
    const last = q.pizzas > 0 ? Math.floor((idx - 1) / per) : first - 1;
    const start = s.prepMinutes + first * s.minutesPerBatch;
    const end = s.prepMinutes + (last + 1) * s.minutesPerBatch;
    return { ...q, start, end };
  });
  const stageOf = (q: (typeof at)[number]) => (minutes >= q.end ? 'ready' : minutes >= q.start ? 'baking' : 'waiting');
  const me = at[at.length - 1];
  const stage = stageOf(me) as 'waiting' | 'baking' | 'ready';
  const ahead = at.slice(0, -1).filter((q) => stageOf(q) !== 'ready').length;
  const toMs = (m: number) => o.t + m * DEMO_MS_PER_MIN;
  const r5 = (m: number) => Math.max(5, Math.ceil(m / 5) * 5);
  const untilOven = Math.max(0, me.start - minutes);
  const readyAt = toMs(me.end + s.bufferMinutes);
  const discs: DiscIn[] = at.filter((q) => stageOf(q) !== 'ready' || q.mine).map((q) => ({ id: q.id, mine: q.mine, stage: stageOf(q) as DiscIn['stage'] }));
  return { stage, ahead, untilOven: [r5(untilOven), r5(untilOven) + 5] as [number, number], readyAt, discs, late: false };
}

async function orderStatus(req: Request, env: Env): Promise<Response> {
  const url = new URL(req.url);
  const o = decode(url.searchParams.get('o'));
  const lang: Lang = o?.lang ?? (isLang(url.searchParams.get('lang') ?? '') ? (url.searchParams.get('lang') as Lang) : 'lb');
  const base = await page(env, req, path(lang, 'orderStatus'));
  if (!o || env.SITE_ENV === 'live') return new Response(base.body, { status: o ? 403 : 200, headers: base.headers });
  const { strings, html } = await readStrings(base, 'data-status-page');
  const v = demoQueue(o, Date.now());
  const time = clock(lang, v.readyAt);
  const big = v.stage === 'waiting' ? plural(lang, v.ahead, { zero: strings.aheadZero, one: strings.aheadOne, other: strings.aheadOther }) : v.stage === 'baking' ? strings.baking : strings.ready;
  const text = v.stage === 'waiting' ? fill(strings.waitText, { m: `${v.untilOven[0]}–${v.untilOven[1]}`, time }) : v.stage === 'baking' ? fill(strings.bakingText, { time }) : fill(strings.readyText, { nr: o.nr });
  const { html: list, total } = itemsHtml(o, false, strings.wish ?? '');
  const svg = ovenSvg(v.discs, esc(o.initial), esc(strings.ovenTitle), esc(strings.ovenDesc));
  const order = ['paid', 'waiting', 'baking', 'ready'];
  const cur = order.indexOf(v.stage);
  let stageState = '';
  const res = new HTMLRewriter()
    .on('head', { element: (el) => void el.append('<meta http-equiv="refresh" content="30">', { html: true }) })
    .on('[data-status-page]', { element: (el) => void el.setAttribute('data-stage', v.stage) })
    .on('figure[data-oven]', { element: (el) => void el.setInnerContent(svg, { html: true }) })
    .on('[data-noorder]', { element: (el) => void el.remove() })
    .on('[data-plan]', { element: (el) => void el.removeAttribute('hidden') })
    .on('[data-plan-big]', { element: (el) => void el.setInnerContent(esc(big), { html: true }) })
    .on('[data-plan-text]', { element: (el) => void el.setInnerContent(esc(text), { html: true }) })
    .on('li[data-stage]', {
      element(el) {
        const k = order.indexOf(el.getAttribute('data-stage') ?? '');
        stageState = k < cur || (k === cur && v.stage === 'ready') ? 'done' : k === cur ? 'now' : 'todo';
        el.setAttribute('data-state', stageState);
        if (k === cur) el.setAttribute('aria-current', 'step');
      },
    })
    .on('[data-stage-sr]', { element: (el) => void el.setInnerContent(stageState === 'done' ? ` (${esc(strings.stageDone)})` : stageState === 'now' ? ` (${esc(strings.stageNow)})` : '', { html: true }) })
    .on('[data-plan-nr]', { element: (el) => void el.setInnerContent(String(o.nr)) })
    .on('[data-plan-items]', { element: (el) => void el.setInnerContent(list, { html: true }) })
    .on('[data-plan-total]', { element: (el) => void el.setInnerContent(money(lang, total)) })
    .on('[data-demo-bar]', { element: (el) => void el.remove() })
    .transform(new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  return new Response(res.body, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

/* ------------------------------------------------------------------
   Einstieg
------------------------------------------------------------------- */
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const p = url.pathname;
    const noindex = { 'x-robots-tag': 'noindex, nofollow' };
    try {
      if (p === '/api/contact') return finish(env, req, await contact(req, env), noindex);
      if (p === '/api/order') return finish(env, req, await orderPost(req, env), noindex);
      if (p === '/api/order/pay') return finish(env, req, await payPost(req, env), noindex);
      if (p === '/api/order-status') return finish(env, req, await orderStatus(req, env), noindex);
      if (p.startsWith('/api/')) return finish(env, req, json({ ok: false, error: 'not_found' }, 404), noindex);
      if (p.startsWith('/admin/') || p === '/admin') {
        // Etappe 6: Login, Sitzung, Dashboard. Bis dahin statische Seite „Im Aufbau“ (admin.dashboard = false).
        const res = await env.ASSETS.fetch(req);
        return finish(env, req, res, { ...noindex, 'cache-control': 'no-store' });
      }
      return env.ASSETS.fetch(req);
    } catch (e) {
      console.error(e);
      return finish(env, req, json({ ok: false, error: 'server' }, 500), noindex);
    }
  },
};
