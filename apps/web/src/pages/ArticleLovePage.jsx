import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import LanguageSwitch from '@/components/LanguageSwitch';

function ArticleLovePage() {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t("articleLove.metaTitle")}</title>
        <meta name="description" content={t("articleLove.metaDescription")} />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <div className="border-b border-[hsl(var(--border))] bg-white py-2 text-center text-[9px] tracking-[0.3em] text-[hsl(var(--muted-foreground))]">
          {t("common.tagline")}
        </div>
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <div className="flex items-center gap-6">
              <LanguageSwitch className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors" />
              <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">{t("common.backHome")}</Link>
            </div>
          </div>
        </header>

        <article className="mx-auto max-w-[680px] px-6 py-20 lg:py-24">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-6 text-center">{t("articleLove.paragraph")}</p>
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-[1.15] text-center mb-14">{t("articleLove.heading")}</h1>
          <div className="space-y-6">
            <p className="font-display text-[1.15rem] text-center text-[hsl(var(--foreground))] my-10">{t("articleLove.paragraph2")}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{t("articleLove.paragraph3")}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{t("articleLove.paragraph4")}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{t("articleLove.paragraph5")}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{t("articleLove.paragraph6")}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{t("articleLove.paragraph7")}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{t("articleLove.paragraph8")}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{t("articleLove.paragraph9")}</p>
            <p className="font-display text-[1.15rem] text-center text-[hsl(var(--foreground))] my-10">{t("articleLove.paragraph10")}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{t("articleLove.paragraph11")}</p>
          </div>
          <div className="mt-16 border-t border-[hsl(var(--border))] pt-8 text-center">
            <p className="text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] mb-7">{t("common.authorUppercase")}</p>
            <button type="button" onClick={() => { window.location.href = "/#contact"; }} className="inline-block border border-[hsl(var(--foreground))] px-9 py-3.5 text-[10px] tracking-[0.25em] hover:bg-[hsl(var(--foreground))] hover:text-white transition-colors">
              {t("articleLove.button")}
            </button>
          </div>
        </article>

        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} {t("common.author")} · PSYcenter
        </footer>
      </div>
    </>
  );
}

export default ArticleLovePage;
