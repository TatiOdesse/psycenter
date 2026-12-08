import translations from './translations.json' with { type: 'json' };

export const DEFAULT_LANGUAGE = 'uk';
export const LANGUAGE_STORAGE_KEY = 'psy_lang';
export const SUPPORTED_LANGUAGES = ['uk', 'ru'];

export function normalizeLanguage(language) {
  if (language === 'ua') return 'uk';
  return SUPPORTED_LANGUAGES.includes(language) ? language : DEFAULT_LANGUAGE;
}

export function readStoredLanguage() {
  try {
    return normalizeLanguage(globalThis.localStorage?.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

const reported = new Set();

/** Resolve a stable component.key using Ukrainian as the fallback language. */
export function createTranslator(language, { warn = import.meta.env?.DEV === true } = {}) {
  const locale = normalizeLanguage(language);
  return (key) => {
    if (key == null || key === '') return '';
    const [group, name, extra] = String(key).split('.');
    const entry = extra === undefined && Object.hasOwn(translations, group)
      && Object.hasOwn(translations[group], name) ? translations[group][name] : undefined;
    const translated = entry?.[locale];
    if (typeof translated === 'string') return translated;

    const reportKey = `${locale}:${key}`;
    if (warn && !reported.has(reportKey)) {
      reported.add(reportKey);
      console.warn(`[i18n] Missing ${locale} translation: ${key}`);
    }
    return typeof entry?.[DEFAULT_LANGUAGE] === 'string' ? entry[DEFAULT_LANGUAGE] : String(key);
  };
}

/** All available label samples used by CSS to reserve language-independent space. */
export function getTranslationVariants(key) {
  const [group, name, extra] = String(key ?? '').split('.');
  const entry = extra === undefined && Object.hasOwn(translations, group)
    && Object.hasOwn(translations[group], name) ? translations[group][name] : undefined;
  return entry ? [...new Set([entry.uk, entry.ru ?? entry.uk])] : [];
}
