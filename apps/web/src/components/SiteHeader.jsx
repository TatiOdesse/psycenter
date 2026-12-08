import React from 'react';
import { Link } from 'react-router-dom';
import SiteLogo from '@/components/SiteLogo';
import NavigationLink from '@/components/NavigationLink';
import TranslatedText from '@/components/TranslatedText';
import MobileNavigation from '@/components/MobileNavigation';
import LanguageSwitch from '@/components/LanguageSwitch';
import ActionButton from '@/components/ActionButton';
import { navigationLinks } from '@/content/navigation';
import { useTranslation } from '@/i18n/useTranslation';

export default function SiteHeader() {
  const { t } = useTranslation();
  return (
    <header className="site-header sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
      <div className="home-header-inner">
        <div className="home-header-brand">
          <SiteLogo className="block text-3xl leading-none text-[hsl(var(--foreground))]" />
          <div className="mt-0.5 text-[8px] tracking-[0.3em] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="home.brandTagline" /></div>
        </div>
        <nav className="home-header-links" aria-label={t('common.primaryNavigation')}>
          {navigationLinks.map((link) => (
            <NavigationLink key={link.label} href={link.href} className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]">
              <TranslatedText translationKey={link.label} />
            </NavigationLink>
          ))}
        </nav>
        <div className="home-header-actions">
          <MobileNavigation links={navigationLinks} />
          <LanguageSwitch />
          <ActionButton asChild variant="outline" size="compact">
            <Link to="/praktykum"><TranslatedText translationKey="common.getAccess" /></Link>
          </ActionButton>
        </div>
      </div>
    </header>
  );
}
