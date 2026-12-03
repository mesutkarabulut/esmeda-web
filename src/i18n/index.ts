import en from './locales/en.json';
import tr from './locales/tr.json';
import de from './locales/de.json';
import fr from './locales/fr.json';
import it from './locales/it.json';
import es from './locales/es.json';
import pt from './locales/pt.json';
import { DEFAULT_LOCALE, type LocaleCode } from './languages';

export type TranslationDictionary = typeof en;

const DICTIONARIES: Record<LocaleCode, TranslationDictionary> = {
  en,
  tr,
  de,
  fr,
  it,
  es,
  pt,
};

export function getTranslations(lang: string): TranslationDictionary {
  const key = lang.toLowerCase() as LocaleCode;
  return DICTIONARIES[key] ?? DICTIONARIES[DEFAULT_LOCALE];
}

export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}
