/**
 * Demo der Online-Bestellung (Briefing C9 „Technik und Demo“) – nur in Vorschau-Builds.
 *
 * Demo-Schlange: startet mit 3 zufälligen Bestellungen (2, 1 und 4 Pizzen) und rückt in Demo-Zeit vor:
 * 1 Demo-Minute = 3 echte Sekunden (umschaltbar auf Echtzeit). Gespeichert in sessionStorage.
 * Der Ofen backt in Ofengängen: bis zu „Pizzen pro Ofengang“ Pizzen gleichzeitig, der Reihe nach,
 * jeder Gang dauert „Minuten pro Ofengang“; vor dem Ofen liegt die Vorbereitungszeit.
 * Keine Namen anderer Gäste, nur Scheiben.
 */
import type { OvenSettings, QueueOrder } from '../ofen';
import { estimateQueue } from '../ofen';
import type { OrderDraft, OrderSource, OrderStatusView, PaymentProvider, PaymentStatus, QueueSnapshot, Stage } from './types';

const KEY = 'lbv-demo-queue-v1';
const PAY_KEY = 'lbv-demo-payment-v1';
const MIN = 60_000;
export const DEMO_SPEED = 20; // 1 Demo-Minute = 3 s

interface DOrder {
  id: string;
  nr: string;
  pizzas: number;
  createdAt: number;
  /** noch nicht im Ofen */
  left: number;
  /** gerade im Ofen */
  inOven: number;
  stage: Stage;
  startedAt?: number;
  readyAt?: number;
  mine?: boolean;
  initial?: string;
  estimateReadyAt?: number;
  draft?: OrderDraft;
}

interface Batch {
  units: { orderId: string; n: number }[];
  startAt: number;
  endAt: number;
}

interface DState {
  v: 1;
  anchorReal: number;
  anchorDemo: number;
  speed: number;
  ovenFreeAt: number;
  batch: Batch | null;
  orders: DOrder[];
  seq: number;
  /** Öffnungszeit simulieren (Vorführung außerhalb der Öffnungszeiten) */
  simulateOpen: boolean;
}

function store(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Eine Demo-Schlange pro Seite: Wartezeit-Anzeige, Bestellablauf und Statusseite teilen dieselbe
 * Instanz, sonst überschreiben sich zwei Zustände gegenseitig im sessionStorage.
 */
let shared: DemoOrderSource | null = null;
export function sharedDemoSource(settings: OvenSettings): DemoOrderSource {
  shared ??= new DemoOrderSource(settings);
  return shared;
}

export class DemoOrderSource implements OrderSource {
  private s: DState;

  constructor(private settings: OvenSettings) {
    this.s = this.load() ?? this.fresh();
    this.advance();
    this.save();
  }

  /* ---------------- Uhr ---------------- */
  now(): number {
    return this.s.anchorDemo + (Date.now() - this.s.anchorReal) * this.s.speed;
  }
  get speed(): number {
    return this.s.speed;
  }
  setSpeed(speed: number): void {
    const n = this.now();
    this.s.anchorDemo = n;
    this.s.anchorReal = Date.now();
    this.s.speed = speed;
    this.save();
  }
  get simulateOpen(): boolean {
    return this.s.simulateOpen;
  }
  setSimulateOpen(v: boolean): void {
    this.s.simulateOpen = v;
    this.save();
  }

  /* ---------------- Speicher ---------------- */
  private load(): DState | null {
    try {
      const raw = store()?.getItem(KEY);
      const s = raw ? (JSON.parse(raw) as DState) : null;
      return s && s.v === 1 ? s : null;
    } catch {
      return null;
    }
  }
  private save(): void {
    try {
      store()?.setItem(KEY, JSON.stringify(this.s));
    } catch {
      /* Speicher voll oder gesperrt: Demo läuft im Speicher weiter */
    }
  }
  private fresh(keepMine?: DOrder[]): DState {
    const now = Date.now();
    const prep = this.settings.prepMinutes * MIN;
    const s: DState = {
      v: 1,
      anchorReal: now,
      anchorDemo: now,
      speed: this.s?.speed ?? DEMO_SPEED,
      ovenFreeAt: 0,
      batch: null,
      orders: [],
      seq: 40,
      simulateOpen: this.s?.simulateOpen ?? false,
    };
    // 3 Bestellungen mit 2, 1 und 4 Pizzen; die erste ist schon vorbereitet
    const make = (pizzas: number, createdAt: number): DOrder => {
      s.seq += 1;
      return { id: `d${s.seq}`, nr: String(s.seq).padStart(3, '0'), pizzas, createdAt, left: pizzas, inOven: 0, stage: 'waiting' };
    };
    s.orders.push(make(2, now - prep - 2 * MIN), make(1, now - prep - MIN), make(4, now - 2 * MIN));
    for (const m of keepMine ?? []) {
      s.seq += 1;
      s.orders.push({ ...m, createdAt: now, left: m.pizzas, inOven: 0, stage: 'waiting', startedAt: undefined, readyAt: undefined, estimateReadyAt: undefined });
    }
    return s;
  }

  /* ---------------- Ofen ---------------- */
  /** Simulation bis „jetzt“ vorrücken und Ergebnis speichern */
  advance(until = this.now()): void {
    const { pizzasPerBatch, minutesPerBatch, prepMinutes } = this.settings;
    const s = this.s;
    for (let guard = 0; guard < 500; guard++) {
      if (s.batch) {
        if (s.batch.endAt > until) break;
        const b = s.batch;
        for (const u of b.units) {
          const o = s.orders.find((x) => x.id === u.orderId);
          if (!o) continue;
          o.inOven = Math.max(0, o.inOven - u.n);
          if (o.left === 0 && o.inOven === 0 && o.stage !== 'ready') {
            o.stage = 'ready';
            o.readyAt = b.endAt;
          }
        }
        s.ovenFreeAt = b.endAt;
        s.batch = null;
        continue;
      }
      // nächsten Ofengang bilden: der Reihe nach, nur vorbereitete Pizzen
      const waiting = s.orders.filter((o) => o.left > 0);
      if (!waiting.length) break;
      const first = waiting[0];
      const start = Math.max(s.ovenFreeAt, first.createdAt + prepMinutes * MIN);
      if (start > until) break;
      let cap = Math.max(1, pizzasPerBatch);
      const units: Batch['units'] = [];
      for (const o of waiting) {
        if (cap === 0) break;
        if (o.createdAt + prepMinutes * MIN > start) break;
        const n = Math.min(cap, o.left);
        o.left -= n;
        o.inOven += n;
        cap -= n;
        if (o.stage === 'waiting') {
          o.stage = 'baking';
          o.startedAt = start;
        }
        units.push({ orderId: o.id, n });
      }
      s.batch = { units, startAt: start, endAt: start + minutesPerBatch * MIN };
    }
    // fertige fremde Bestellungen werden abgeholt und verschwinden nach einer Weile
    s.orders = s.orders.filter((o) => o.mine || o.stage !== 'ready' || (o.readyAt ?? 0) > until - 3 * MIN);
  }

  /** Projektion: wann kommt eine Bestellung in den Ofen, wann ist sie fertig? (auf einer Kopie) */
  private project(id: string): { startAt: number; readyAt: number } | null {
    const saved = this.s;
    this.s = structuredClone(saved);
    try {
      let t = this.now();
      for (let i = 0; i < 400; i++) {
        this.advance(t);
        const cur = this.s.orders.find((x) => x.id === id);
        if (!cur) return null;
        if (cur.stage === 'ready') return { startAt: cur.startedAt ?? t, readyAt: cur.readyAt ?? t };
        t += MIN;
      }
      return null;
    } finally {
      this.s = saved;
    }
  }

  /* ---------------- OrderSource ---------------- */
  async getQueue(): Promise<QueueSnapshot> {
    this.advance();
    this.save();
    const orders: QueueOrder[] = this.s.orders
      .filter((o) => o.stage !== 'ready')
      .map((o) => ({ id: o.id, pizzas: o.left + o.inOven, createdAt: o.createdAt, status: o.stage === 'baking' ? 'baking' : 'waiting' }));
    return { orders, updatedAt: Date.now(), now: this.now() };
  }

  async placeOrder(draft: OrderDraft): Promise<{ id: string; nr: string }> {
    this.advance();
    const now = this.now();
    this.s.seq += 1;
    const pizzas = draft.items.filter((i) => i.oven).reduce((n, i) => n + i.qty, 0);
    let createdAt = now;
    // Vorbestellung für später: kommt so in den Ofen, dass sie zur Abholzeit fertig ist
    if (draft.pickup !== 'asap') {
      const [h, m] = draft.pickup.split(':').map(Number);
      const d = new Date(now);
      const target = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m).getTime();
      createdAt = Math.max(now, target - (this.settings.prepMinutes + this.settings.minutesPerBatch + this.settings.bufferMinutes) * MIN);
    }
    const order: DOrder = {
      id: `m${this.s.seq}`,
      nr: String(this.s.seq).padStart(3, '0'),
      pizzas: Math.max(0, pizzas),
      createdAt,
      left: Math.max(0, pizzas),
      inOven: 0,
      stage: pizzas > 0 ? 'waiting' : 'ready',
      readyAt: pizzas > 0 ? undefined : now,
      mine: true,
      initial: (draft.firstName.trim()[0] || '·').toUpperCase(),
      draft,
    };
    this.s.orders.push(order);
    const p = this.project(order.id);
    order.estimateReadyAt = (p?.readyAt ?? now) + this.settings.bufferMinutes * MIN;
    this.save();
    return { id: order.id, nr: order.nr };
  }

  async getStatus(id: string): Promise<OrderStatusView | null> {
    this.advance();
    this.save();
    const o = this.s.orders.find((x) => x.id === id);
    if (!o || !o.draft) return null;
    const now = this.now();
    const idx = this.s.orders.indexOf(o);
    const ahead = this.s.orders.slice(0, idx).filter((x) => x.stage !== 'ready').length;
    const p = o.stage === 'ready' ? null : this.project(id);
    const r5up = (ms: number) => Math.ceil(ms / (5 * MIN)) * 5 * MIN;
    let untilOven: [number, number] | null = null;
    if (o.stage === 'waiting' && p) {
      const m = Math.max(0, (p.startAt - now) / MIN);
      const lo = Math.max(0, Math.round(m / 5) * 5);
      untilOven = [lo, lo + 5];
    }
    const readyAt = o.stage === 'ready' ? (o.readyAt ?? now) : r5up(p?.readyAt ?? now);
    const late = o.stage !== 'ready' && o.estimateReadyAt != null && now > o.estimateReadyAt;
    const discs = this.s.orders
      .filter((x) => x.stage !== 'ready' || x.id === id)
      .map((x) => ({ id: x.id, mine: x.id === id, stage: x.stage }));
    return { id: o.id, nr: o.nr, stage: o.stage, ahead, untilOven, readyAt, late, discs, initial: o.initial ?? '·', draft: o.draft, now };
  }

  /** zuletzt aufgegebene eigene Bestellung (für die Statusseite ohne Parameter) */
  lastMine(): string | null {
    const mine = this.s.orders.filter((o) => o.mine);
    return mine.length ? mine[mine.length - 1].id : null;
  }

  /* ---------------- Vorführleiste ---------------- */
  /** „Nächste Bestellung fertig“: die vorderste nicht fertige Bestellung ist sofort fertig */
  demoNext(): void {
    this.advance();
    const now = this.now();
    const o = this.s.orders.find((x) => x.stage !== 'ready');
    if (!o) return;
    o.left = 0;
    o.inOven = 0;
    o.stage = 'ready';
    o.startedAt ??= now;
    o.readyAt = now;
    if (this.s.batch) {
      this.s.batch.units = this.s.batch.units.filter((u) => u.orderId !== o.id);
      if (!this.s.batch.units.length) {
        this.s.batch = null;
        this.s.ovenFreeAt = now;
      }
    }
    this.advance();
    this.save();
  }

  /** „Zeit vorspulen (+5 Min.)“ */
  demoForward(minutes = 5): void {
    this.s.anchorDemo += minutes * MIN;
    this.advance();
    this.save();
  }

  /** „Neue Bestellung vor mir“: eine vorbereitete Bestellung mit 1–4 Pizzen direkt vor die eigene */
  demoInsert(id: string | null): boolean {
    this.advance();
    const idx = id ? this.s.orders.findIndex((x) => x.id === id) : -1;
    const mine = idx >= 0 ? this.s.orders[idx] : null;
    if (mine && mine.stage !== 'waiting') return false;
    const now = this.now();
    this.s.seq += 1;
    const pizzas = 1 + Math.floor(Math.random() * 4);
    const o: DOrder = {
      id: `d${this.s.seq}`,
      nr: String(this.s.seq).padStart(3, '0'),
      pizzas,
      createdAt: Math.min(now - this.settings.prepMinutes * MIN, mine ? mine.createdAt : now),
      left: pizzas,
      inOven: 0,
      stage: 'waiting',
    };
    if (idx >= 0) this.s.orders.splice(idx, 0, o);
    else this.s.orders.push(o);
    this.advance();
    this.save();
    return true;
  }

  /** „Zurücksetzen“: Demo-Schlange neu, die eigene Bestellung reiht sich wieder hinten ein */
  demoReset(): void {
    const mine = this.s.orders.filter((o) => o.mine && o.draft);
    this.s = this.fresh(mine.slice(-1));
    const m = this.s.orders.find((o) => o.mine);
    if (m) {
      const p = this.project(m.id);
      m.estimateReadyAt = (p?.readyAt ?? this.now()) + this.settings.bufferMinutes * MIN;
    }
    this.advance();
    this.save();
  }

  estimateNew() {
    const q = this.s.orders
      .filter((o) => o.stage !== 'ready')
      .map((o) => ({ id: o.id, pizzas: o.left + o.inOven, createdAt: o.createdAt, status: o.stage === 'baking' ? ('baking' as const) : ('waiting' as const) }));
    return estimateQueue(q, this.settings);
  }
}

/* ------------------------------------------------------------------
   Demo-Zahlung: es wird nichts bezahlt
------------------------------------------------------------------- */
interface PayRec {
  id: string;
  status: PaymentStatus;
  draft: OrderDraft;
}

export class DemoPaymentProvider implements PaymentProvider {
  constructor(private payPath: string) {}

  private read(): PayRec | null {
    try {
      const raw = store()?.getItem(PAY_KEY);
      return raw ? (JSON.parse(raw) as PayRec) : null;
    } catch {
      return null;
    }
  }
  private write(rec: PayRec | null): void {
    try {
      if (rec) store()?.setItem(PAY_KEY, JSON.stringify(rec));
      else store()?.removeItem(PAY_KEY);
    } catch {
      /* ignorieren */
    }
  }

  async createPayment(draft: OrderDraft): Promise<{ paymentId: string; redirectUrl: string }> {
    const id = `p${Date.now().toString(36)}`;
    this.write({ id, status: 'open', draft });
    return { paymentId: id, redirectUrl: `${this.payPath}?p=${id}` };
  }

  async getPayment(paymentId: string): Promise<{ status: PaymentStatus; draft: OrderDraft } | null> {
    const rec = this.read();
    return rec && rec.id === paymentId ? { status: rec.status, draft: rec.draft } : null;
  }

  /** nur Demo: Ergebnis der simulierten Zahlung setzen */
  simulate(paymentId: string, status: PaymentStatus): void {
    const rec = this.read();
    if (rec && rec.id === paymentId) this.write({ ...rec, status });
  }

  current(): PayRec | null {
    return this.read();
  }

  clear(): void {
    this.write(null);
  }
}
