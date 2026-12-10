/**
 * Geteilte Module aus src/ lesen import.meta.env (Astro/Vite ersetzt es beim Build). Im Worker gibt es
 * import.meta.env nicht: Dort ist es undefined, und die Module fallen auf ihre Standardwerte zurück
 * (z. B. BASE = „/“ in src/i18n/config.ts).
 */
interface ImportMeta {
  readonly env?: {
    readonly BASE_URL?: string;
    readonly SITE_ENV?: string;
    readonly SITE_HOST?: string;
  };
}
