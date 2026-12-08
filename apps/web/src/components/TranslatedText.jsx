import React from 'react';
import { getTranslationVariants } from '@/i18n/translation';
import { useTranslation } from '@/i18n/useTranslation';
import { cn } from '@/lib/utils';

/** Reserve the space needed by either language at the current responsive width. */
export default function TranslatedText({ translationKey, className }) {
  const { t, language } = useTranslation();
  const variants = getTranslationVariants(translationKey);
  const text = t(translationKey);
  const textLanguage = text === variants[0] ? 'uk' : language;
  return (
    <span className={cn('translated-text', className)} data-translation-key={translationKey}>
      {variants.map((text, index) => (
        <span key={index} className="translated-text__sizer" lang={index === 0 ? 'uk' : 'ru'} aria-hidden="true">{text}</span>
      ))}
      <span className="translated-text__value" lang={textLanguage}>{text}</span>
    </span>
  );
}
