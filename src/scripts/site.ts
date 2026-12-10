/**
 * Kleines Skript für alle Seiten (Besucher laden keinen Admin-Code, Standard 13.2):
 * Statuszeile, Kopf als Material, Menü am Handy (Blatt mit Feder), Sprachmenü, Häufige Fragen (Feder),
 * Angebotsreihe zum Ziehen, Einblendung „So bestellen“, feste Leiste am Handy, Vorschau-Schalter.
 * Bewegung nach Apple („Designing Fluid Interfaces“): Federn statt fester Dauer, jede Bewegung unterbrechbar,
 * Ziehen folgt dem Zeiger 1:1, beim Loslassen zählt der Schwung (siehe spring.ts).
 */
import { DOW_KEYS, statusAt, windowsOn, zoned } from '@/lib/hours-core';
import { data, fill } from './data';
import { Spring, Velocity, project, reducedMotion, rubberband } from './spring';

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

/* ---------------- Kopf: wird beim Scrollen zu Material (Fallback ohne CSS-Scroll-Timeline) ---------------- */
const head = document.querySelector<HTMLElement>('.site-head');
if (head && !CSS.supports('animation-timeline: scroll()') && 'IntersectionObserver' in window) {
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none';
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => head.toggleAttribute('data-scrolled', !e.isIntersecting)).observe(sentinel);
}

/* ---------------- Menü am Handy (Briefing D3): ein Blatt aus dem Menü-Knopf ----------------
 * Öffnen und Schließen sind eine Feder auf dem Fortschritt (0 zu, 1 offen): Wer mitten im Schließen wieder
 * auf „Menü“ tippt, dreht die Bewegung um, ohne Sprung. Nach oben ziehen schiebt das Blatt 1:1 weg; beim Loslassen
 * entscheidet der Schwung (Projektion), ob es geht oder zurückfedert. Escape und Tippen daneben schließen. */
const panel = document.querySelector<HTMLElement>('[data-mnav]');
const scrim = document.querySelector<HTMLElement>('[data-mnav-scrim]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
let menuOpen = false;
let sheetH = 1;
const sheet = { p: 0, y: 0 };
function paintSheet() {
  if (!panel || !scrim) return;
  const { p, y } = sheet;
  const q = Math.max(0, Math.min(1, p));
  const away = Math.max(0, Math.min(1, -y / sheetH));
  panel.style.opacity = String(Math.min(1, q * 1.8));
  panel.style.transform = `translateY(${y + (1 - p) * -16}px) scale(${0.9 + 0.1 * p})`;
  scrim.style.opacity = String(q * (1 - away));
  scrim.style.visibility = q > 0.001 ? 'visible' : 'hidden';
}
const sheetP = new Spring(0, (v) => ((sheet.p = v), paintSheet()), { damping: 1, response: 0.38 });
const sheetY = new Spring(0, (v) => ((sheet.y = v), paintSheet()), { damping: 1, response: 0.32, rest: 0.5 });

function settleClosed() {
  if (!panel) return;
  if (menuOpen) return;
  panel.removeAttribute('data-open');
  sheetY.set(0);
  sheetP.set(0);
}
function setMenu(open: boolean, velocity?: number) {
  if (!panel || !openBtn || !scrim) return;
  menuOpen = open;
  openBtn.setAttribute('aria-expanded', String(open));
  scrim.style.pointerEvents = open ? 'auto' : 'none';
  if (open) {
    panel.setAttribute('data-open', '');
    document.body.style.overflow = 'hidden';
    sheetH = panel.offsetHeight || 1;
    // Lässt sich der Inhalt scrollen, zieht nur der Griff; sonst das ganze Blatt
    const scrollable = panel.scrollHeight > panel.clientHeight + 1;
    panel.style.touchAction = scrollable ? 'pan-y' : 'none';
    sheetY.to(0);
    sheetP.to(1);
    closeBtn?.focus({ preventScroll: true });
  } else {
    document.body.style.overflow = '';
    openBtn.focus({ preventScroll: true });
    if (velocity !== undefined) {
      // weggeschoben: mit dem Schwung des Fingers weiter nach oben, dann zu
      sheetY.to(-sheetH - 32, { velocity, damping: 1, response: 0.3 }).then(() => settleClosed());
    } else {
      sheetP.to(0).then(() => settleClosed());
    }
  }
}
if (panel && openBtn && scrim) {
  paintSheet();
  openBtn.addEventListener('click', () => setMenu(true));
  closeBtn?.addEventListener('click', () => setMenu(false));
  scrim.addEventListener('click', () => setMenu(false));
  panel.addEventListener('keydown', (e) => {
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

  // Ziehen: erst nach 10 px Weg entscheiden, dann 1:1; nach unten gibt der Rand weich nach (Gummiband)
  const vel = new Velocity();
  let pid: number | null = null;
  let startY = 0;
  let base = 0;
  let dragging = false;
  let swallowClick = false;
  panel.addEventListener('pointerdown', (e) => {
    if (!menuOpen || e.button !== 0) return;
    const scrollable = panel.scrollHeight > panel.clientHeight + 1;
    if (scrollable && !(e.target as Element).closest('[data-mnav-grab]')) return;
    pid = e.pointerId;
    startY = e.clientY;
    dragging = false;
    vel.reset();
  });
  panel.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pid) return;
    const dy = e.clientY - startY;
    if (!dragging) {
      if (Math.abs(dy) < 10) return;
      dragging = true;
      panel.setPointerCapture(e.pointerId);
      sheetY.stop();
      base = sheet.y;
      startY = e.clientY;
    }
    const raw = base + (e.clientY - startY);
    vel.add(raw);
    sheetY.set(raw < 0 ? raw : rubberband(raw, sheetH));
  });
  const end = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    pid = null;
    if (!dragging) return;
    dragging = false;
    swallowClick = true;
    setTimeout(() => (swallowClick = false), 0);
    const v = vel.get();
    if (sheet.y + project(v) < -sheetH * 0.3) setMenu(false, Math.min(v, 0));
    else sheetY.to(0, { velocity: v, damping: 0.8, response: 0.32 });
  };
  panel.addEventListener('pointerup', end);
  panel.addEventListener('pointercancel', end);
  panel.addEventListener(
    'click',
    (e) => {
      if (swallowClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
}
window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
  if (e.matches && menuOpen) {
    setMenu(false);
    settleClosed();
  }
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

/* ---------------- Häufige Fragen: die Antwort klappt mit einer Feder auf und zu ----------------
 * Ohne JavaScript bleibt <details> wie es ist. Die Feder läuft auf der Höhe in Pixeln und startet immer von der
 * Höhe, die gerade zu sehen ist: Wer während des Aufklappens noch einmal tippt, kehrt die Bewegung mit ihrem
 * Schwung um. Das Plus klappt im selben Takt zum Minus (--p). Bei reduzierter Bewegung sofort, wie nativ. */
for (const det of document.querySelectorAll<HTMLDetailsElement>('.faq details')) {
  const sum = det.querySelector('summary');
  const body = det.querySelector<HTMLElement>('.answer');
  const pm = det.querySelector<HTMLElement>('.pm');
  if (!sum || !body) continue;
  det.dataset.spring = '';
  let full = 1;
  const spring = new Spring(det.open ? 1 : 0, (h) => {
    body.style.height = `${Math.max(0, h)}px`;
    const p = Math.max(0, Math.min(1, h / full));
    body.style.opacity = String(Math.min(1, p * 1.5));
    pm?.style.setProperty('--p', String(p));
  }, { damping: 1, response: 0.42, rest: 0.5 });
  const finish = () => {
    if (spring.target > 0) {
      body.style.height = '';
      body.style.opacity = '';
    } else {
      det.open = false;
      body.style.height = '';
      body.style.opacity = '';
    }
  };
  sum.addEventListener('click', (e) => {
    if (reducedMotion()) return;
    e.preventDefault();
    const opening = spring.target === 0 || !det.open;
    if (opening) {
      if (!det.open) {
        det.open = true;
        spring.set(0);
      }
      full = body.scrollHeight || 1;
      void spring.to(full).then(() => spring.target > 0 && finish());
    } else {
      full = body.scrollHeight || 1;
      // war die Antwort schon ganz offen, steht die Feder auf der echten Höhe
      if (!spring.running) spring.set(body.offsetHeight);
      void spring.to(0).then(() => spring.target === 0 && finish());
    }
  });
  // Öffnet der Browser selbst (Suche auf der Seite, Sprungmarke), zieht die Feder nach
  det.addEventListener('toggle', () => {
    if (det.open && spring.target === 0 && !spring.running) {
      full = body.scrollHeight || 1;
      spring.set(full);
      finish();
    }
    if (!det.open && spring.target > 0) {
      spring.set(0);
      body.style.height = '';
      body.style.opacity = '';
    }
  });
}

/* ---------------- Angebotsreihe: mit der Maus ziehen wie am Handy ----------------
 * Finger und Trackpad scrollen nativ (mit Einrasten). Mit der Maus folgt die Reihe dem Zeiger 1:1; beim Loslassen
 * rollt sie mit dem Schwung aus und rastet an der Kachel ein, die dem projizierten Endpunkt am nächsten ist.
 * Am Anfang und Ende gibt sie weich nach. Die Pfeile springen kachelweise, mit derselben Feder. */
for (const shelf of document.querySelectorAll<HTMLElement>('[data-shelf]')) {
  const track = shelf.firstElementChild as HTMLElement | null;
  if (!track) continue;
  const tiles = [...track.children] as HTMLElement[];
  const nav = shelf.parentElement?.querySelector<HTMLElement>('[data-shelf-nav]');
  const prev = nav?.querySelector<HTMLButtonElement>('[data-dir="prev"]');
  const next = nav?.querySelector<HTMLButtonElement>('[data-dir="next"]');
  shelf.style.position = 'relative';
  const max = () => Math.max(0, shelf.scrollWidth - shelf.clientWidth);
  const pad = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const snaps = () => tiles.map((t) => Math.min(max(), Math.max(0, t.offsetLeft - pad())));
  const nearest = (x: number) => snaps().reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a), 0);
  const paint = (x: number) => {
    const m = max();
    shelf.scrollLeft = Math.min(m, Math.max(0, x));
    const over = x < 0 ? x : x > m ? x - m : 0;
    track.style.transform = over ? `translateX(${-over}px)` : '';
  };
  const spring = new Spring(shelf.scrollLeft, paint, { damping: 1, response: 0.5, rest: 0.5 });
  const glide = (target: number, velocity?: number, damping = 1) => {
    shelf.setAttribute('data-gliding', '');
    void spring.to(target, { velocity, damping, response: 0.5 }).then(() => {
      if (!spring.running) shelf.removeAttribute('data-gliding');
    });
  };
  const sync = () => {
    if (!spring.running) spring.set(shelf.scrollLeft);
  };
  // Pfeile: erste Kachel rechts von hier; am Rand gesperrt (über Sichtbarkeit, ohne Scroll-Listener)
  prev?.addEventListener('click', () => {
    if (prev.getAttribute('aria-disabled') === 'true') return;
    sync();
    const here = spring.target;
    const s = snaps().filter((x) => x < here - 4);
    glide(s.length ? s[s.length - 1] : 0);
  });
  next?.addEventListener('click', () => {
    if (next.getAttribute('aria-disabled') === 'true') return;
    sync();
    const here = spring.target;
    glide(snaps().find((x) => x > here + 4) ?? max());
  });
  if (nav && 'IntersectionObserver' in window && tiles.length) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const btn = e.target === tiles[0] ? prev : next;
          btn?.setAttribute('aria-disabled', String(e.intersectionRatio > 0.98));
        }
      },
      { root: shelf, threshold: [0, 0.98, 1] },
    );
    io.observe(tiles[0]);
    io.observe(tiles[tiles.length - 1]);
  }
  // Ziehen mit der Maus
  const vel = new Velocity();
  let pid: number | null = null;
  let startX = 0;
  let startScroll = 0;
  let dragging = false;
  let swallowClick = false;
  shelf.addEventListener('dragstart', (e) => e.preventDefault());
  shelf.addEventListener('wheel', () => {
    if (spring.running) {
      spring.stop();
      shelf.removeAttribute('data-gliding');
    }
  }, { passive: true });
  shelf.addEventListener('pointerdown', (e) => {
    // mitten im Ausrollen greifen hält die Reihe an, wo sie gerade ist
    if (spring.running) {
      spring.stop();
      track.style.transform = '';
      shelf.removeAttribute('data-gliding');
    }
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    pid = e.pointerId;
    startX = e.clientX;
    startScroll = shelf.scrollLeft;
    dragging = false;
    vel.reset();
  });
  shelf.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pid) return;
    const dx = e.clientX - startX;
    if (!dragging) {
      if (Math.abs(dx) < 6) return;
      dragging = true;
      shelf.setPointerCapture(e.pointerId);
      shelf.setAttribute('data-dragging', '');
      startX = e.clientX;
    }
    const raw = startScroll - (e.clientX - startX);
    vel.add(raw);
    const m = max();
    const w = shelf.clientWidth;
    spring.set(raw < 0 ? -rubberband(-raw, w) : raw > m ? m + rubberband(raw - m, w) : raw);
  });
  const end = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    pid = null;
    if (!dragging) return;
    dragging = false;
    shelf.removeAttribute('data-dragging');
    swallowClick = true;
    setTimeout(() => (swallowClick = false), 0);
    const v = vel.get();
    const target = nearest(Math.min(max(), Math.max(0, spring.value + project(v))));
    glide(target, v, Math.abs(v) > 400 ? 0.86 : 1);
  };
  shelf.addEventListener('pointerup', end);
  shelf.addEventListener('pointercancel', end);
  shelf.addEventListener(
    'click',
    (e) => {
      if (swallowClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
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
          // wer schnell scrollt, sieht trotzdem alles: auch bereits überscrollte Elemente sofort zeigen.
          // Schwelle 0 zusätzlich, damit auch ein Sprung von „kaum sichtbar“ zu „schon vorbei“ gemeldet wird.
          if (e.intersectionRatio >= 0.25 || e.boundingClientRect.bottom < 0) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: [0, 0.25] },
    );
    reveal.forEach((el) => io.observe(el));
  }
}

/* ---------------- Feste Leiste am Handy (Briefing D3) ---------------- */
const hero = document.querySelector<HTMLElement>('[data-hero]');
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
