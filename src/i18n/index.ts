import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import type { Locale, Messages } from './types';
import { zh } from './zh';

export type { Locale, Messages };

export const locales = ['fr', 'en', 'es', 'zh'] as const;

const catalogs: Record<Locale, Messages> = { fr, en, es, zh };

const tags: Record<Locale, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  es: 'es-ES',
  zh: 'zh-CN',
};

let current: Locale = 'fr';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getLocale(): Locale {
  return current;
}

export function setLocale(locale: Locale): void {
  current = locale;
  document.documentElement.lang = locale;
}

export function messages(): Messages {
  return catalogs[current];
}

export function localeTag(locale: Locale = current): string {
  return tags[locale];
}

export function allCatalogs(): Record<Locale, Messages> {
  return catalogs;
}
