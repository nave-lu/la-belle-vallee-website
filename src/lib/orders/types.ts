/**
 * Schnittstellen der Online-Bestellung (Briefing C9 „Technik“).
 * In dieser Runde gibt es nur DemoOrderSource und DemoPaymentProvider (src/lib/orders/demo.ts).
 * Phase 2 (nicht jetzt bauen): SupabaseOrderSource (Region EU) und MollieProvider – die Zahlung wird dann
 * immer beim Anbieter nachgelesen, nie aus dem Webhook-Inhalt übernommen. Seiten und Komponenten
 * sprechen nur mit diesen Schnittstellen und bleiben beim Umstieg unverändert.
 */
import type { QueueOrder } from '../ofen';

export interface CartItem {
  id: string;
  name: string;
  qty: number;
  unitPrice: number;
  /** zählt als Ofenlast */
  oven: boolean;
  wish?: string;
}

export interface OrderDraft {
  lang: string;
  items: CartItem[];
  total: number;
  /** 'asap' oder Uhrzeit HH:MM (heute) */
  pickup: string;
  firstName: string;
  phone: string;
  email: string;
}

export interface QueueSnapshot {
  /** Bestellungen, die noch nicht fertig sind, in Reihenfolge (nur Ofenlast, keine Namen) */
  orders: QueueOrder[];
  /** Zeitpunkt der Daten (ms) – „aktualisiert vor {n} Sekunden“ */
  updatedAt: number;
  /** aktuelle Zeit der Quelle (Demo: Demo-Uhr) */
  now: number;
}

export type Stage = 'waiting' | 'baking' | 'ready';

export interface OrderStatusView {
  id: string;
  nr: string;
  stage: Stage;
  /** Bestellungen vor dieser (wartend oder im Ofen) */
  ahead: number;
  /** Spanne bis zum Ofen in Minuten, auf 5 gerundet (nur wartend) */
  untilOven: [number, number] | null;
  /** geschätzte Abholzeit (ms), auf 5 Minuten aufgerundet */
  readyAt: number;
  /** über der ursprünglichen Schätzung */
  late: boolean;
  /** Scheiben für den Ofenbogen: keine Namen, nur Reihenfolge und Stand */
  discs: { id: string; mine: boolean; stage: Stage }[];
  initial: string;
  draft: OrderDraft;
  now: number;
}

export interface OrderSource {
  getQueue(): Promise<QueueSnapshot>;
  getStatus(id: string): Promise<OrderStatusView | null>;
  placeOrder(draft: OrderDraft): Promise<{ id: string; nr: string }>;
}

export type PaymentStatus = 'open' | 'paid' | 'failed' | 'canceled';

export interface PaymentProvider {
  /** legt eine Zahlung an; redirectUrl führt zur Zahlungsseite des Anbieters (Demo: eigene Seite) */
  createPayment(draft: OrderDraft): Promise<{ paymentId: string; redirectUrl: string }>;
  /** liest den Stand immer beim Anbieter nach */
  getPayment(paymentId: string): Promise<{ status: PaymentStatus; draft: OrderDraft } | null>;
}
