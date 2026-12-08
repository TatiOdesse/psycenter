import NavigationLink from '@/components/NavigationLink';
import React, { useEffect, useRef, useState } from 'react';
import ActionButton from '@/components/ActionButton';
import TranslatedText from '@/components/TranslatedText';
import { useTranslation } from '@/i18n/useTranslation';

export default function MobileNavigation({ links }) {
  const { t } = useTranslation();
  const [isOpen, setOpen] = useState(false);
  const rootRef = useRef(null);
  const menuId = React.useId();

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      rootRef.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1025px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <div className="mobile-navigation" ref={rootRef} data-open={isOpen}>
      <ActionButton variant="ghost" size="icon" className="mobile-navigation__toggle"
        onClick={() => setOpen((open) => !open)}
        aria-expanded={isOpen} aria-controls={menuId}
        aria-label={t(isOpen ? 'common.closeMenu' : 'common.openMenu')}>
        <span className="mobile-navigation__icon" aria-hidden="true">
          <span /><span /><span />
        </span>
      </ActionButton>
      <nav id={menuId} className="mobile-navigation__dropdown"
        aria-label={t('common.primaryNavigation')} aria-hidden={!isOpen}
        inert={isOpen ? undefined : ''}>
        {links.map((link) => (
          <NavigationLink key={link.label} href={link.href} onClick={() => setOpen(false)}>
            <TranslatedText translationKey={link.label} />
          </NavigationLink>
        ))}
      </nav>
    </div>
  );
}
