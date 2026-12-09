/** Title, Description und Brotkrumen je Seite (Briefing H3) */
import { path, type Lang, type PageKey } from '@/i18n/config';
import { stripOpenPoints, t, type TKey } from '@/i18n';

export const SEO_KEYS: Record<PageKey | 'notFound', string> = {
  home: 'home.seo',
  menu: 'menu.seo',
  order: 'order.seo',
  orderStatus: 'orderStatus.seo',
  demoPayment: 'pay.seo',
  table: 'table.seo',
  tableThanks: 'tableThanks.seo',
  orderTerms: 'orderTerms.seo',
  imprint: 'imprint.seo',
  privacy: 'privacy.seo',
  notFound: 'notFound.seo',
};

export function seo(lang: Lang, page: PageKey | 'notFound') {
  const k = SEO_KEYS[page];
  return {
    title: stripOpenPoints(t(lang, `${k}.title` as TKey, undefined, { hyphens: false })),
    description: stripOpenPoints(t(lang, `${k}.description` as TKey, undefined, { hyphens: false })),
  };
}

/** Name einer Seite in der Brotkrumen-Navigation */
const CRUMB: Partial<Record<PageKey, TKey>> = {
  menu: 'nav.menu',
  order: 'nav.order',
  orderStatus: 'orderStatus.h1',
  demoPayment: 'pay.h1',
  table: 'nav.table',
  tableThanks: 'tableThanks.h1',
  orderTerms: 'orderTerms.h1',
  imprint: 'imprint.h1',
  privacy: 'privacy.h1',
};
const PARENT: Partial<Record<PageKey, PageKey>> = { orderStatus: 'order', demoPayment: 'order', tableThanks: 'table' };

export function trail(lang: Lang, page: PageKey): { name: string; href: string }[] {
  if (page === 'home') return [];
  const out = [{ name: 'La Belle Vallée', href: path(lang, 'home') }];
  const parent = PARENT[page];
  if (parent) out.push({ name: stripOpenPoints(t(lang, CRUMB[parent]!, undefined, { hyphens: false })), href: path(lang, parent) });
  out.push({ name: stripOpenPoints(t(lang, CRUMB[page]!, undefined, { hyphens: false })), href: path(lang, page) });
  return out;
}
