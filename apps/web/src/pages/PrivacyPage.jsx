import React from 'react';
import { Link } from 'react-router-dom';
import SiteLogo from '@/components/SiteLogo';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import TranslatedText from '@/components/TranslatedText';
import LanguageSwitch from '@/components/LanguageSwitch';

function PrivacyPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t("privacy.metaTitle")}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <SiteLogo className="text-2xl" />
            <div className="flex items-center gap-6">
              <LanguageSwitch />
              <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="common.backHome" /></Link>
            </div>
          </div>
        </header>
        <article className="mx-auto max-w-[760px] px-6 py-16 lg:py-20">
          <h1 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-light mb-3"><TranslatedText translationKey="privacy.heading" /></h1>
          <p className="text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] mb-12"><TranslatedText translationKey="privacy.paragraph" /></p>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph2" /></p>
              <p><TranslatedText translationKey="privacy.paragraph3" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading2" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph4" /></p>
              <p><TranslatedText translationKey="privacy.paragraph5" /></p>
              <p><TranslatedText translationKey="privacy.paragraph6" /></p>
              <p><TranslatedText translationKey="privacy.paragraph7" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading3" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph8" /></p>
              <p><TranslatedText translationKey="privacy.paragraph9" /></p>
              <p><TranslatedText translationKey="privacy.paragraph10" /></p>
              <p><TranslatedText translationKey="privacy.paragraph11" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading4" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph12" /></p>
              <p><TranslatedText translationKey="privacy.paragraph13" /></p>
              <p><TranslatedText translationKey="privacy.paragraph14" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading5" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph15" /></p>
              <p><TranslatedText translationKey="privacy.paragraph16" /></p>
              <p><TranslatedText translationKey="privacy.paragraph17" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading6" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph18" /></p>
              <p><TranslatedText translationKey="privacy.paragraph19" /></p>
              <p><TranslatedText translationKey="privacy.paragraph20" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading7" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph21" /></p>
              <p><TranslatedText translationKey="privacy.paragraph22" /></p>
              <p><TranslatedText translationKey="privacy.paragraph23" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading8" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph24" /></p>
              <p><TranslatedText translationKey="privacy.paragraph25" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading9" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph26" /></p>
              <p><TranslatedText translationKey="privacy.paragraph27" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading10" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph28" /></p>
              <p><TranslatedText translationKey="privacy.paragraph29" /></p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4"><TranslatedText translationKey="privacy.sectionHeading11" /></h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="privacy.paragraph30" /></p>
              <p><TranslatedText translationKey="privacy.paragraph31" /></p>
              <p><TranslatedText translationKey="privacy.paragraph32" /></p>
              <p>Telegram: @PSY_Center</p>
              <p><TranslatedText translationKey="privacy.paragraph33" /></p>
            </div>
          </section>
        </article>
        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} PSYcenter
        </footer>
      </div>
    </>
  );
}

export default PrivacyPage;
