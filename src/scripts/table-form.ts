/**
 * Tischanfrage (Briefing G1, Standard 10): Prüfung am Feld, Uhrzeiten des gewählten Tages,
 * Versand per fetch an /api/contact. Scheitert der Versand, bleiben die Eingaben stehen und das Telefon steht da.
 * Auf einem reinen Dateihoster (SITE_HOST=static, GitHub-Pages-Vorschau) entfällt der Versand: Demo.
 */
import { addDays, slots, windowsOn, zoned, type HoursData } from '@/lib/hours-core';

for (const form of document.querySelectorAll<HTMLFormElement>('[data-table-form]')) init(form);

function init(form: HTMLFormElement) {
  const S = JSON.parse(form.dataset.strings || '{}') as Record<string, string>;
  const hours = JSON.parse(form.dataset.hours || '{}') as HoursData;
  const $ = <T extends HTMLElement>(sel: string) => form.querySelector<T>(sel)!;
  const date = $<HTMLInputElement>('[name=date]');
  const time = $<HTMLSelectElement>('[name=time]');
  const persons = $<HTMLInputElement>('[name=persons]');
  const name = $<HTMLInputElement>('[name=name]');
  const phone = $<HTMLInputElement>('[name=phone]');
  const email = $<HTMLInputElement>('[name=email]');
  const consent = $<HTMLInputElement>('[name=consent]');
  const summary = $<HTMLElement>('[data-summary]');
  const fail = $<HTMLElement>('[data-fail]');
  const submit = $<HTMLButtonElement>('[data-submit]');
  const hint = $<HTMLElement>('[data-persons-hint]');
  const ts = $<HTMLInputElement>('[data-ts]');
  ts.value = String(Date.now());

  // Datum: heute bis heute + 60 Tage (Luxemburger Zeit)
  const today = zoned(new Date(), hours.tz).iso;
  date.min = today;
  date.max = addDays(today, 60);

  // Vorbefüllen: ?personen=4#tisch
  const pre = Number(new URLSearchParams(location.search).get('personen'));
  if (pre >= 1 && pre <= 30) persons.value = String(pre);

  const allOptions = time.innerHTML;
  const dayOpen = (iso: string) => windowsOn(iso, hours).windows.length > 0;

  function fillTimes() {
    const iso = date.value;
    const keep = time.value;
    if (!iso || !dayOpen(iso)) {
      time.innerHTML = allOptions;
      time.value = keep;
      return;
    }
    const { windows } = windowsOn(iso, hours);
    const now = zoned(new Date(), hours.tz);
    const groups = windows
      .map((w, i) => ({
        label: i === 0 ? S.lunch : S.dinner,
        times: slots([w], 15, 45).filter((t) => iso !== now.iso || Number(t.slice(0, 2)) * 60 + Number(t.slice(3)) > now.minutes + 30),
      }))
      .filter((g) => g.times.length);
    time.innerHTML =
      `<option value="">${S.timeChoose}</option>` +
      groups.map((g) => `<optgroup label="${g.label}">${g.times.map((t) => `<option value="${t}">${t}</option>`).join('')}</optgroup>`).join('');
    if ([...time.options].some((o) => o.value === keep)) time.value = keep;
  }

  const checks: [HTMLElement, () => boolean][] = [
    [date, () => !!date.value && date.value >= date.min && date.value <= date.max && dayOpen(date.value)],
    [time, () => !!time.value],
    [persons, () => /^\d+$/.test(persons.value) && +persons.value >= 1 && +persons.value <= 30],
    [name, () => name.value.trim().length >= 2],
    [phone, () => phone.value.replace(/[^\d+]/g, '').length >= 6],
    [email, () => !email.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())],
    [consent, () => consent.checked],
  ];

  const fieldOf = (el: HTMLElement) => el.closest<HTMLElement>('.field')!;
  function setValid(el: HTMLElement, ok: boolean) {
    const f = fieldOf(el);
    if (ok) {
      f.removeAttribute('data-invalid');
      el.removeAttribute('aria-invalid');
    } else {
      f.setAttribute('data-invalid', '');
      el.setAttribute('aria-invalid', 'true');
    }
  }

  date.addEventListener('change', () => {
    fillTimes();
    setValid(date, checks[0][1]());
  });
  persons.addEventListener('input', () => {
    hint.hidden = !(+persons.value >= 13);
  });
  for (const [el, ok] of checks) {
    el.addEventListener('blur', () => {
      if (fieldOf(el).hasAttribute('data-invalid')) setValid(el, ok());
    });
    el.addEventListener('change', () => {
      if (fieldOf(el).hasAttribute('data-invalid')) setValid(el, ok());
    });
  }

  let busy = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    fail.hidden = true;
    const bad = checks.filter(([el, ok]) => {
      const v = ok();
      setValid(el, v);
      return !v;
    });
    if (bad.length) {
      summary.innerHTML = `<p>${S.summary}</p><ul>${bad
        .map(([el]) => `<li><a href="#${el.id}">${fieldOf(el).querySelector('.error')?.textContent ?? ''}</a></li>`)
        .join('')}</ul>`;
      summary.hidden = false;
      summary.focus();
      return;
    }
    summary.hidden = true;
    busy = true;
    submit.setAttribute('aria-disabled', 'true');
    submit.textContent = S.sending;
    try {
      // Reiner Dateihoster (GitHub-Pages-Vorschau) hat keine /api/-Routen: Demo geht direkt zur Danke-Seite
      if (import.meta.env.SITE_HOST !== 'static') {
        const body = Object.fromEntries(new FormData(form).entries());
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'content-type': 'application/json', accept: 'application/json' },
          body: JSON.stringify(body),
        });
        const out = (await res.json().catch(() => ({}))) as { ok?: boolean };
        if (!res.ok || !out.ok) throw new Error(String(res.status));
      }
      try {
        sessionStorage.setItem('lbv-table-phone', phone.value.trim());
      } catch {
        /* ignorieren */
      }
      location.href = S.thanks;
    } catch {
      fail.hidden = false;
      fail.focus?.();
    } finally {
      busy = false;
      submit.removeAttribute('aria-disabled');
      submit.textContent = S.submit;
    }
  });
}
