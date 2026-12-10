/**
 * Kleines Skript für alle Seiten (Besucher laden keinen Admin-Code, Standard 13.2):
 * Statuszeile, Menü am Handy, Sprachmenü, Glutlicht-Fallback, Glutschein im Hero, Einblendung „So bestellen“,
 * feste Leiste am Handy, Vorschau-Schalter für offene Punkte.
 */
import { DOW_KEYS, statusAt, windowsOn, zoned } from '@/lib/hours-core';
import { data, fill } from './data';

const d = data();
const root = document.documentElement;
const mq = (q: string) => window.matchMedia(q).matches;

/* ---------------- Statuszeile (Briefing C8.1) ---------------- */
function statusSentence(now: Date): { text: string; state: string; times: string } {
  const st = statusAt(now, d.hours);
  const z = zoned(now, d.tz);
  const { windows } = windowsOn(z.iso, d.hours);
  // Die heutigen Zeiten für die lange Form (Brett „Heute“): Der Satz mit Stimme steht schon im Hero
  const times = windows.map((w) => `${w.from}–${w.to}`).join(` ${d.s.and} `);
  const closedNext = (next: { daysAhead: number; dow: number; at: string } | null) =>
    next ? fill(d.s.closedNext, { day: next.daysAhead === 1 ? d.s.tomorrow : d.days[DOW_KEYS[next.dow]], time: next.at }) : d.s.closedToday;
  switch (st.kind) {
    case 'open':
      return { text: fill(d.s.open, { time: st.until }), state: 'open', times };
    case 'later':
      return { text: fill(d.s.later, { time: st.at }), state: 'later', times };
    case 'restDay':
      // Der Satz nennt den Dienstag: nur dann, sonst die nächste Öffnung
      return { text: z.dow === 2 ? d.s.restDay : closedNext(st.next), state: 'restDay', times: '' };
    case 'special':
      return { text: st.special.text?.[d.lang] || closedNext(st.next), state: 'special', times: '' };
    default:
      return { text: closedNext(st.next), state: 'closed', times };
  }
}

function renderStatus() {
  const now = new Date();
  const s = statusSentence(now);
  for (const el of document.querySelectorAll<HTMLElement>('[data-status]')) {
    el.dataset.state = s.state;
    const target = el.querySelector<HTMLElement>('[data-status-text]');
    if (!target) continue;
    // lang: nur die heutigen Zeiten (die Überschrift „Heute“ steht darüber); ohne Zeiten der Satz
    const text = el.dataset.status === 'long' ? s.times || s.text : s.text;
    if (target.textContent !== text) target.textContent = text;
  }
  // heutigen Tag in der Tabelle markieren
  const key = DOW_KEYS[zoned(now, d.tz).dow];
  for (const tr of document.querySelectorAll<HTMLElement>('.hours-table tr[data-day]')) {
    if (tr.dataset.day === key) tr.setAttribute('data-today', '');
    else tr.removeAttribute('data-today');
  }
}
renderStatus();
setInterval(renderStatus, 30_000);

/* ---------------- Hinweis-Leiste: befristet bis Mitternacht ---------------- */
for (const n of document.querySelectorAll<HTMLElement>('.notice[data-to]')) {
  const to = n.dataset.to;
  if (to && zoned(new Date(), d.tz).iso > to) n.hidden = true;
}

/* ---------------- Menü am Handy (Briefing D3) ---------------- */
const panel = document.querySelector<HTMLElement>('[data-mnav]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
function setMenu(open: boolean) {
  if (!panel || !openBtn) return;
  if (open) {
    panel.setAttribute('data-open', '');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  } else {
    panel.removeAttribute('data-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    openBtn.focus();
  }
}
openBtn?.addEventListener('click', () => setMenu(true));
closeBtn?.addEventListener('click', () => setMenu(false));
panel?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
  if (e.key !== 'Tab') return;
  const f = [...panel.querySelectorAll<HTMLElement>('a[href], button')].filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  const first = f[0];
  const last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});
window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
  if (e.matches && panel?.hasAttribute('data-open')) setMenu(false);
});

/* ---------------- Sprachmenü: schließt bei Klick daneben und Escape ---------------- */
for (const det of document.querySelectorAll<HTMLDetailsElement>('[data-lang-menu]')) {
  document.addEventListener('click', (e) => {
    if (det.open && !det.contains(e.target as Node)) det.open = false;
  });
  det.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && det.open) {
      det.open = false;
      det.querySelector('summary')?.focus();
    }
  });
}

/* ---------------- Glutlicht: Fallback ohne Scroll-Driven Animations (Briefing C6) ---------------- */
if (!CSS.supports('animation-timeline: scroll()') && 'IntersectionObserver' in window) {
  const steps = [...document.querySelectorAll<HTMLElement>('[data-glow-step]')];
  if (steps.length) {
    const seen = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < 0) seen.add(e.target as HTMLElement);
          else seen.delete(e.target as HTMLElement);
        }
        const level = Math.max(1, ...[...seen].map((el) => Number(el.dataset.glowStep) || 1));
        if (level > 1) root.dataset.glow = String(level);
        else delete root.dataset.glow;
      },
      { rootMargin: '0px 0px -40% 0px' },
    );
    steps.forEach((s) => io.observe(s));
  }
}

/* ---------------- Glutschein im Hero, nur mit feinem Zeiger (Briefing C7) ---------------- */
const hero = document.querySelector<HTMLElement>('[data-hero]');
if (hero && mq('(hover: hover) and (pointer: fine)')) {
  const shine = hero.querySelector<HTMLElement>('.hero__shine');
  let raf = 0;
  let px = 0;
  let py = 0;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    px = e.clientX - r.left;
    py = e.clientY - r.top;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      shine?.style.setProperty('--x', `${px}px`);
      shine?.style.setProperty('--y', `${py}px`);
      hero.setAttribute('data-shine', '');
    });
  });
  hero.addEventListener('pointerleave', () => hero.removeAttribute('data-shine'));
}

/* ---------------- Einblendung nur bei „So bestellen“: einmal, nicht beim Zurückscrollen ---------------- */
const reveal = [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-arch]')];
if (reveal.length) {
  if (!('IntersectionObserver' in window) || mq('(prefers-reduced-motion: reduce)')) {
    reveal.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // wer schnell scrollt, sieht trotzdem alles: auch bereits überscrollte Elemente sofort zeigen
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.25 },
    );
    reveal.forEach((el) => io.observe(el));
  }
}

/* ---------------- Feste Leiste am Handy (Briefing D3) ---------------- */
const bar = document.querySelector<HTMLElement>('[data-mbar]');
if (bar && hero && 'IntersectionObserver' in window) {
  let heroVisible = true;
  let footVisible = false;
  const update = () => {
    const show = !heroVisible && !footVisible;
    if (show) bar.setAttribute('data-show', '');
    else bar.removeAttribute('data-show');
    bar.inert = !show;
  };
  bar.inert = true;
  new IntersectionObserver(([e]) => {
    heroVisible = e.isIntersecting;
    update();
  }).observe(hero);
  const foot = document.querySelector('[data-footer]');
  if (foot)
    new IntersectionObserver(([e]) => {
      footVisible = e.isIntersecting;
      update();
    }).observe(foot);
}

/* ---------------- Vorschau: offene Punkte ein-/ausblenden ---------------- */
const pill = document.querySelector<HTMLButtonElement>('[data-preview-toggle]');
if (pill) {
  const sync = () => pill.setAttribute('aria-pressed', root.hasAttribute('data-hide-open') ? 'false' : 'true');
  sync();
  pill.addEventListener('click', () => {
    const hide = !root.hasAttribute('data-hide-open');
    if (hide) root.setAttribute('data-hide-open', '');
    else root.removeAttribute('data-hide-open');
    try {
      localStorage.setItem('lbv-hide-open', hide ? '1' : '0');
    } catch {
      /* ignorieren */
    }
    sync();
  });
}

/* ---------------- Wartezeit-Anzeige: Demo-Code nur in Vorschau-Builds ---------------- */
if (import.meta.env.SITE_ENV !== 'live' && d.orderingMode === 'demo' && document.querySelector('[data-wait]')) {
  void import('./wait');
}
