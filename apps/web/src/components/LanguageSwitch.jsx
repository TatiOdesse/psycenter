import React from 'react';
import ActionButton from '@/components/ActionButton';
import { useTranslation } from '@/i18n/useTranslation';

export default function LanguageSwitch({ className = 'text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors' }) {
  const { t, language, toggleLanguage } = useTranslation();
  return (
    <ActionButton variant="ghost" size="icon" type="button" onClick={toggleLanguage} className={className}
      aria-label={t('common.languageSwitchLabel')}>
      {language === 'uk' ? 'RU' : 'UA'}
    </ActionButton>
  );
}
