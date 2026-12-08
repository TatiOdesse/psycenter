import { useContext } from 'react';
import { TranslationContext } from './TranslationProvider';

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) throw new Error('useTranslation must be used inside TranslationProvider');
  return context;
}
