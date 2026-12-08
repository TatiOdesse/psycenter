import React from 'react';
import { useTranslation } from '@/i18n/useTranslation';

export default function LanguageSwitch({ className = 'text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors' }) {
  const { t, language, toggleLanguage } = useTranslation();
  return (
    <button type="button" onClick={toggleLanguage} className={className}
      aria-label={t('common.languageSwitchLabel')}>
      {language === 'uk' ? 'RU' : 'UA'}
    </button>
  );
}
