/**
 * Wählt die Quelle der Bestellungen nach ordering.mode. Demo-Code gibt es nur in Vorschau-Builds:
 * Im Live-Build ist der Zweig mit dem dynamischen Import tot und wird nicht gebündelt.
 * Phase 2: mode "live" → SupabaseOrderSource + MollieProvider (nicht in dieser Runde).
 */
import type { OvenSettings } from '../ofen';
import type { OrderSource, PaymentProvider } from './types';
import type { DemoOrderSource, DemoPaymentProvider } from './demo';

export interface Backend {
  source: OrderSource;
  payments: PaymentProvider;
  demo?: { source: DemoOrderSource; payments: DemoPaymentProvider };
}

export async function orderBackend(mode: string, settings: OvenSettings, payPath: string): Promise<Backend> {
  if (import.meta.env.SITE_ENV !== 'live' && mode === 'demo') {
    const m = await import('./demo');
    const source = m.sharedDemoSource(settings);
    const payments = new m.DemoPaymentProvider(payPath);
    return { source, payments, demo: { source, payments } };
  }
  throw new Error(`Online-Bestellung: keine Quelle für ordering.mode = ${mode} (Phase 2)`);
}
