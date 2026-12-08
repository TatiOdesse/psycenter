import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { createTranslator, LANGUAGE_STORAGE_KEY, normalizeLanguage, readStoredLanguage } from './translation';

export const TranslationContext = createContext(null);

export function TranslationProvider({ children, initialLanguage }) {
  const [language, updateLanguage] = useState(() => initialLanguage === undefined
    ? readStoredLanguage() : normalizeLanguage(initialLanguage));

  const setLanguage = useCallback((nextLanguage) => {
    updateLanguage(normalizeLanguage(nextLanguage));
  }, []);

  const toggleLanguage = useCallback(() => {
    updateLanguage((current) => current === 'uk' ? 'ru' : 'uk');
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Language switching still works when browser storage is unavailable.
    }
  }, [language]);

  useEffect(() => {
    const syncLanguage = (event) => {
      if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) {
        updateLanguage(normalizeLanguage(event.newValue));
      }
    };
    window.addEventListener('storage', syncLanguage);
    return () => window.removeEventListener('storage', syncLanguage);
  }, []);

  const t = useMemo(() => createTranslator(language), [language]);
  const value = useMemo(() => ({ t, language, setLanguage, toggleLanguage }),
    [t, language, setLanguage, toggleLanguage]);

  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>;
}
