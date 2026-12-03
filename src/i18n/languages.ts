export interface LanguageDefinition {
  code: string;
  nativeName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
  hreflang: string;
}

/**
 * Single source of truth for all supported website languages.
 * Adding a new language requires:
 * 1. Adding an entry here (supports both 'ltr' and future 'rtl' languages).
 * 2. Creating `src/i18n/locales/<code>.json` with identical keys.
 * 3. Adding the locale code to `astro.config.mjs` `i18n.locales`.
 */
export const SUPPORTED_LANGUAGES = [
  { code: 'tr', nativeName: 'Türkçe', shortLabel: 'TR', dir: 'ltr', hreflang: 'tr' },
  { code: 'de', nativeName: 'Deutsch', shortLabel: 'DE', dir: 'ltr', hreflang: 'de' },
  { code: 'en', nativeName: 'English', shortLabel: 'EN', dir: 'ltr', hreflang: 'en' },
  { code: 'fr', nativeName: 'Français', shortLabel: 'FR', dir: 'ltr', hreflang: 'fr' },
  { code: 'it', nativeName: 'Italiano', shortLabel: 'IT', dir: 'ltr', hreflang: 'it' },
  { code: 'es', nativeName: 'Español', shortLabel: 'ES', dir: 'ltr', hreflang: 'es' },
  { code: 'pt', nativeName: 'Português', shortLabel: 'PT', dir: 'ltr', hreflang: 'pt' },
] as const satisfies readonly LanguageDefinition[];

export type LocaleCode = (typeof SUPPORTED_LANGUAGES)[number]['code'];

export const DEFAULT_LOCALE: LocaleCode = 'en';

export const LOCALE_CODES: readonly LocaleCode[] = SUPPORTED_LANGUAGES.map((l) => l.code);

export function isSupportedLocale(code: string | undefined): code is LocaleCode {
  if (!code) return false;
  return (LOCALE_CODES as readonly string[]).includes(code.toLowerCase());
}

export function getLanguageConfig(code: string): LanguageDefinition {
  const normalized = code.toLowerCase();
  return SUPPORTED_LANGUAGES.find((l) => l.code === normalized) ?? SUPPORTED_LANGUAGES[2];
}
