// Localization setup.
//
// English is bundled; every other language is loaded on demand the first time it is selected.
// To add a language: copy locales/en.ts to locales/<code>.ts, translate the values (TypeScript
// will refuse to build if a key is missing or misspelled), then add one entry to
// SUPPORTED_LOCALES and LOCALE_LOADERS below.
import { createI18n } from 'vue-i18n';
import { de as vuetifyDe, en as vuetifyEn, es as vuetifyEs, fr as vuetifyFr, pt as vuetifyPt, tr as vuetifyTr } from 'vuetify/locale';
import en, { type Messages } from './locales/en';

export const SUPPORTED_LOCALES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'pt-BR', name: 'Português (Brasil)' },
  { code: 'tr', name: 'Türkçe' }
] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number]['code'];

const LOCALE_LOADERS: Record<Exclude<AppLocale, 'en'>, () => Promise<{ default: Messages }>> = {
  es: () => import('./locales/es'),
  fr: () => import('./locales/fr'),
  de: () => import('./locales/de'),
  'pt-BR': () => import('./locales/pt-BR'),
  tr: () => import('./locales/tr')
};

// Vuetify's own component strings (pagination, "No data", close labels, ...).
const VUETIFY_MESSAGES: Record<AppLocale, unknown> = {
  en: vuetifyEn,
  es: vuetifyEs,
  fr: vuetifyFr,
  de: vuetifyDe,
  'pt-BR': vuetifyPt,
  tr: vuetifyTr
};

const STORAGE_KEY = 'ssmagLocale';
const DEFAULT_LOCALE: AppLocale = 'en';

const isSupportedLocale = (value: unknown): value is AppLocale =>
  SUPPORTED_LOCALES.some((locale) => locale.code === value);

const withVuetify = (code: AppLocale, messages: Messages) => ({ ...messages, $vuetify: VUETIFY_MESSAGES[code] });

// Named date formats used with d(date, 'short' | 'long'); Intl applies each language's conventions.
const DATETIME_FORMATS = {
  short: { year: 'numeric', month: 'short', day: 'numeric' },
  long: { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }
} as const;

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages: { en: withVuetify('en', en) } as Record<string, Messages>,
  datetimeFormats: Object.fromEntries(SUPPORTED_LOCALES.map((option) => [option.code, DATETIME_FORMATS])),
  missingWarn: import.meta.env.DEV,
  fallbackWarn: false
});

const readStoredLocale = (): AppLocale | null => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isSupportedLocale(stored) ? stored : null;
  } catch {
    return null;
  }
};

// Match the browser's preferred languages: exact tag first ("pt-BR"), then base language ("es-MX" -> "es",
// "pt-PT" -> "pt-BR").
export const detectBrowserLocale = (languages: readonly string[] = navigator.languages ?? [navigator.language]) => {
  for (const language of languages) {
    if (!language) continue;
    const exact = SUPPORTED_LOCALES.find((locale) => locale.code.toLowerCase() === language.toLowerCase());
    if (exact) return exact.code;
    const base = language.split('-')[0].toLowerCase();
    const partial = SUPPORTED_LOCALES.find((locale) => locale.code.split('-')[0].toLowerCase() === base);
    if (partial) return partial.code;
  }
  return DEFAULT_LOCALE;
};

const loadedLocales = new Set<AppLocale>(['en']);

export const setLocale = async (code: AppLocale, { persist = true } = {}) => {
  if (!isSupportedLocale(code)) code = DEFAULT_LOCALE;

  if (!loadedLocales.has(code) && code !== 'en') {
    const messages = await LOCALE_LOADERS[code]();
    i18n.global.setLocaleMessage(code, withVuetify(code, messages.default) as unknown as Messages);
    loadedLocales.add(code);
  }

  i18n.global.locale.value = code;
  document.documentElement.lang = code;

  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this visit only.
    }
  }
};

export const initLocale = async () => {
  const stored = readStoredLocale();
  try {
    await setLocale(stored ?? detectBrowserLocale(), { persist: Boolean(stored) });
  } catch {
    await setLocale(DEFAULT_LOCALE, { persist: false });
  }
};

// For code outside components (composables, plain modules).
// Pass a number for plural keys ("one | many"), or an object for {named} placeholders.
export const t = (key: string, params?: number | Record<string, unknown>): string => {
  if (params === undefined) return i18n.global.t(key);
  if (typeof params === 'number') return i18n.global.t(key, params);
  return i18n.global.t(key, params);
};
