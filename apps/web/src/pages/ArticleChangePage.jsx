import React from 'react';
import { Link } from 'react-router-dom';
import SiteLogo from '@/components/SiteLogo';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import TranslatedText from '@/components/TranslatedText';
import ActionButton from '@/components/ActionButton';
import LanguageSwitch from '@/components/LanguageSwitch';

function ArticleChangePage() {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t("articleChange.metaTitle")}</title>
        <meta name="description" content={t("articleChange.metaDescription")} />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">

        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <SiteLogo className="text-2xl" />
            <div className="flex items-center gap-6">
              <LanguageSwitch className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors" />
              <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="common.backHome" /></Link>
            </div>
          </div>
        </header>

        <article className="mx-auto max-w-[680px] px-6 py-20 lg:py-24">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-6 text-center"><TranslatedText translationKey="articleChange.paragraph" /></p>
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-[1.15] text-center mb-14"><TranslatedText translationKey="articleChange.heading" /></h1>
          <div className="space-y-6">
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="articleChange.paragraph2" /></p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="articleChange.paragraph3" /></p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="articleChange.paragraph4" /></p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="articleChange.paragraph5" /></p>
            <p className="font-display text-[1.15rem] text-center text-[hsl(var(--foreground))] my-10"><TranslatedText translationKey="articleChange.paragraph6" /></p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="articleChange.paragraph7" /></p>
          </div>
          <div className="mt-16 border-t border-[hsl(var(--border))] pt-8 text-center">
            <p className="text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] mb-7"><TranslatedText translationKey="common.authorUppercase" /></p>
            <ActionButton variant="outline" size="default" type="button" onClick={() => { window.location.href = "/#contact"; }} >
              <TranslatedText translationKey="articleChange.button" />
            </ActionButton>
          </div>
        </article>

        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} <TranslatedText translationKey="common.author" /> · PSYcenter
        </footer>
      </div>
    </>
  );
}

export default ArticleChangePage;
