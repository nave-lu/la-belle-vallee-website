/**
 * Bestellleiste am Handy als Blatt (unter 1024 px): Antippen oder Hochziehen zeigt, was im Warenkorb liegt, ohne die
 * Seite zu verlassen. Das Blatt folgt dem Finger 1:1, gibt an den Enden weich nach und entscheidet beim Loslassen
 * nach dem Schwung (Projektion), ob es offen bleibt. Dahinter wird die Seite gedämpft; Escape und Tippen daneben
 * schließen. Ab 1024 px ist die Leiste eine Spalte und die Liste immer sichtbar – dort tut dieses Skript nichts.
 */
import { Spring, Velocity, project, rubberband } from './spring';

export interface CartSheet {
  refresh(count: number): void;
}

export function cartSheet(form: HTMLFormElement): CartSheet {
  const bar = form.querySelector<HTMLElement>('[data-obar]');
  const sheet = form.querySelector<HTMLElement>('[data-obar-sheet]');
  const toggle = form.querySelector<HTMLButtonElement>('[data-obar-toggle]');
  const head = toggle?.parentElement ?? null;
  const inner = sheet?.parentElement ?? null;
  if (!bar || !sheet || !toggle || !head || !inner) return { refresh() {} };

  const wide = window.matchMedia('(min-width: 1024px)');
  const scrim = document.createElement('div');
  scrim.className = 'obar-scrim';
  scrim.setAttribute('aria-hidden', 'true');
  document.body.append(scrim);

  let full = 1;
  let open = false;
  let count = 0;
  const measure = () => {
    const list = sheet.firstElementChild as HTMLElement | null;
    full = Math.max(1, Math.min(list?.scrollHeight ?? 0, Math.round(window.innerHeight * 0.45)));
  };
  const paint = (h: number) => {
    if (wide.matches) return;
    const over = h < 0 ? rubberband(-h, 140) : 0;
    sheet.style.height = `${Math.max(0, h)}px`;
    inner.style.transform = over ? `translateY(${over}px)` : '';
    const p = Math.max(0, Math.min(1, h / full));
    scrim.style.opacity = String(p);
    scrim.style.visibility = p > 0.001 ? 'visible' : 'hidden';
    toggle.style.setProperty('--p', String(p));
    bar.toggleAttribute('data-raised', p > 0.001);
  };
  const spring = new Spring(0, paint, { damping: 1, response: 0.36, rest: 0.5 });

  const setOpen = (next: boolean, velocity?: number) => {
    open = next && count > 0 && !wide.matches;
    toggle.setAttribute('aria-expanded', String(open));
    scrim.style.pointerEvents = open ? 'auto' : 'none';
    measure();
    sheet.style.overflowY = 'hidden';
    const momentum = velocity !== undefined && Math.abs(velocity) > 300;
    void spring.to(open ? full : 0, { velocity, damping: momentum ? 0.82 : 1 }).then(() => {
      if (open && !spring.running) sheet.style.overflowY = 'auto';
    });
  };

  toggle.addEventListener('click', (e) => {
    if (swallowClick) {
      e.preventDefault();
      return;
    }
    setOpen(!open);
  });
  scrim.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Ziehen an Summe und Griff: nach 8 px Weg 1:1, Höhe wächst nach oben
  const vel = new Velocity();
  let pid: number | null = null;
  let startY = 0;
  let base = 0;
  let dragging = false;
  let swallowClick = false;
  head.addEventListener('pointerdown', (e) => {
    if (wide.matches || count === 0 || e.button !== 0) return;
    pid = e.pointerId;
    startY = e.clientY;
    dragging = false;
    vel.reset();
  });
  head.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pid) return;
    const dy = startY - e.clientY;
    if (!dragging) {
      if (Math.abs(dy) < 8) return;
      dragging = true;
      head.setPointerCapture(e.pointerId);
      spring.stop();
      measure();
      base = spring.value;
      startY = e.clientY;
      sheet.style.overflowY = 'hidden';
    }
    const raw = base + (startY - e.clientY);
    vel.add(raw);
    spring.set(raw > full ? full + rubberband(raw - full, full) : raw);
  });
  const end = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    pid = null;
    if (!dragging) return;
    dragging = false;
    swallowClick = true;
    setTimeout(() => (swallowClick = false), 0);
    const v = vel.get();
    setOpen(spring.value + project(v) > full / 2, v);
  };
  head.addEventListener('pointerup', end);
  head.addEventListener('pointercancel', end);

  const reset = () => {
    spring.set(0);
    open = false;
    toggle.setAttribute('aria-expanded', 'false');
    scrim.style.pointerEvents = 'none';
    sheet.style.height = '';
    sheet.style.overflowY = '';
    inner.style.transform = '';
    scrim.style.visibility = 'hidden';
    bar.removeAttribute('data-raised');
  };
  wide.addEventListener('change', reset);

  return {
    refresh(n: number) {
      count = n;
      toggle.hidden = n === 0;
      bar.toggleAttribute('data-has-items', n > 0);
      if (n === 0 && open) setOpen(false);
      else if (open) {
        measure();
        void spring.to(full);
      }
    },
  };
}
