export interface LanguageDefinition {
  code: string;
  nativeName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
  hreflang: string;
  ogLocale: string;
}

/**
 * Single source of truth for all supported website languages.
 * Adding a new language requires:
 * 1. Adding an entry here (supports both 'ltr' and future 'rtl' languages).
 * 2. Creating `src/i18n/locales/<code>.json` with identical keys.
 * 3. Adding the locale code to `astro.config.mjs` `i18n.locales`.
 */
export const SUPPORTED_LANGUAGES = [
  { code: 'tr', nativeName: 'Türkçe', shortLabel: 'TR', dir: 'ltr', hreflang: 'tr', ogLocale: 'tr_TR' },
  { code: 'de', nativeName: 'Deutsch', shortLabel: 'DE', dir: 'ltr', hreflang: 'de', ogLocale: 'de_CH' },
  { code: 'en', nativeName: 'English', shortLabel: 'EN', dir: 'ltr', hreflang: 'en', ogLocale: 'en_US' },
  { code: 'fr', nativeName: 'Français', shortLabel: 'FR', dir: 'ltr', hreflang: 'fr', ogLocale: 'fr_CH' },
  { code: 'it', nativeName: 'Italiano', shortLabel: 'IT', dir: 'ltr', hreflang: 'it', ogLocale: 'it_CH' },
  { code: 'es', nativeName: 'Español', shortLabel: 'ES', dir: 'ltr', hreflang: 'es', ogLocale: 'es_ES' },
  { code: 'pt', nativeName: 'Português', shortLabel: 'PT', dir: 'ltr', hreflang: 'pt', ogLocale: 'pt_PT' },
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
