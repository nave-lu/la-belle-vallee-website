/**
 * Federn für alles, was man anfassen kann (Apple, „Designing Fluid Interfaces“, WWDC 2018).
 * Statt fester Dauer zwei Werte: Dämpfung (1 = kein Überschwingen, < 1 = federt nach) und Antwortzeit in
 * Sekunden. Eine Feder startet immer vom aktuellen Wert und behält ihre Geschwindigkeit, wenn ein neues
 * Ziel kommt: Man kann jede Bewegung mitten im Lauf greifen und umkehren, ohne Sprung und ohne Ruck.
 * Bei reduzierter Bewegung springt der Wert sofort ans Ziel.
 */
export interface SpringOpts {
  /** Dämpfungsgrad: 1 kritisch gedämpft (Standard), 0.8 nur nach Schwung (Wischen, Loslassen) */
  damping?: number;
  /** Antwortzeit in Sekunden (keine Dauer: wie schnell der Wert das Ziel erreicht) */
  response?: number;
  /** Ab welchem Abstand die Feder als angekommen gilt, in der Einheit des Werts (für Pixel 0.5).
   *  Ohne Angabe ein Tausendstel des Ziels: passend für Werte von 0 bis 1. */
  rest?: number;
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Spring {
  value: number;
  velocity = 0;
  target: number;
  private opts: Required<SpringOpts>;
  private raf = 0;
  private last = 0;
  private done: (() => void) | null = null;

  constructor(
    value: number,
    private onUpdate: (v: number, s: Spring) => void,
    opts: SpringOpts = {},
  ) {
    this.value = value;
    this.target = value;
    this.opts = { damping: opts.damping ?? 1, response: opts.response ?? 0.4, rest: opts.rest ?? 0 };
  }

  get running() {
    return this.raf !== 0;
  }

  /** Neues Ziel. Ohne `velocity` läuft die bisherige Geschwindigkeit weiter (keine Wand beim Umkehren). */
  to(target: number, o: SpringOpts & { velocity?: number } = {}): Promise<void> {
    this.target = target;
    if (o.velocity !== undefined) this.velocity = o.velocity;
    if (o.damping !== undefined) this.opts.damping = o.damping;
    if (o.response !== undefined) this.opts.response = o.response;
    if (reducedMotion()) {
      this.set(target);
      return Promise.resolve();
    }
    this.done?.();
    const p = new Promise<void>((r) => (this.done = r));
    if (!this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
    return p;
  }

  /** Wert direkt setzen (Finger zieht 1:1), hält eine laufende Feder an */
  set(value: number) {
    this.stop();
    this.value = value;
    this.target = value;
    this.velocity = 0;
    this.onUpdate(value, this);
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.done?.();
    this.done = null;
  }

  private tick = (now: number) => {
    const { damping, response } = this.opts;
    const k = (2 * Math.PI / response) ** 2; // Steifigkeit bei Masse 1
    const c = (4 * Math.PI * damping) / response; // Dämpfung
    let dt = Math.min(0.064, (now - this.last) / 1000);
    this.last = now;
    // kleine feste Schritte, damit auch steife Federn stabil bleiben
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      const a = -k * (this.value - this.target) - c * this.velocity;
      this.velocity += a * h;
      this.value += this.velocity * h;
      dt -= h;
    }
    // angekommen, sobald der Rest unsichtbar ist: eine Pixel-Feder läuft nicht noch eine halbe Sekunde im Zehntelpixel nach
    const rest = this.opts.rest || 0.001 * Math.max(1, Math.abs(this.target));
    if (Math.abs(this.velocity) < rest * 10 && Math.abs(this.value - this.target) < rest) {
      this.value = this.target;
      this.velocity = 0;
      this.onUpdate(this.value, this);
      this.raf = 0;
      this.done?.();
      this.done = null;
      return;
    }
    this.onUpdate(this.value, this);
    this.raf = requestAnimationFrame(this.tick);
  };
}

/** Wohin eine Bewegung mit dieser Geschwindigkeit (px/s) ausrollt, wie beim Scrollen (Apple-Beispielcode) */
export const project = (velocity: number, deceleration = 0.998) => ((velocity / 1000) * deceleration) / (1 - deceleration);

/** Weicher Rand: je weiter über die Grenze gezogen wird, desto weniger folgt das Element */
export const rubberband = (overshoot: number, dimension: number, constant = 0.55) =>
  (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));

/** Geschwindigkeit aus den letzten Zeigerbewegungen (px/s), nicht nur aus dem letzten Punkt */
export class Velocity {
  private samples: { t: number; v: number }[] = [];
  add(v: number, t = performance.now()) {
    this.samples.push({ t, v });
    while (this.samples.length > 2 && t - this.samples[0].t > 100) this.samples.shift();
  }
  reset() {
    this.samples = [];
  }
  get(): number {
    const s = this.samples;
    if (s.length < 2) return 0;
    const a = s[0];
    const b = s[s.length - 1];
    const dt = (b.t - a.t) / 1000;
    // wer vor dem Loslassen kurz stillhält, wirft nicht
    if (dt <= 0 || performance.now() - b.t > 80) return 0;
    return (b.v - a.v) / dt;
  }
}
