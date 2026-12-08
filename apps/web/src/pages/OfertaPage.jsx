import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import LanguageSwitch from '@/components/LanguageSwitch';

function OfertaPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t("publicOffer.metaTitle")}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <div className="flex items-center gap-6">
              <LanguageSwitch />
              <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">{t("common.backHome")}</Link>
            </div>
          </div>
        </header>
        <article className="mx-auto max-w-[760px] px-6 py-16 lg:py-20">
          <h1 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-light mb-3">{t("publicOffer.heading")}</h1>
          <p className="text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] mb-12">{t("publicOffer.paragraph")}</p>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph2")}</p>
              <p>{t("publicOffer.paragraph3")}</p>
              <p>{t("publicOffer.paragraph4")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading2")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph5")}</p>
              <p>{t("publicOffer.paragraph6")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading3")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph7")}</p>
              <p>{t("publicOffer.paragraph8")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading4")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph9")}</p>
              <p>{t("publicOffer.paragraph10")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading5")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph11")}</p>
              <p>{t("publicOffer.paragraph12")}</p>
              <p>{t("publicOffer.paragraph13")}</p>
              <p>{t("publicOffer.paragraph14")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading6")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph15")}</p>
              <p>{t("publicOffer.paragraph16")}</p>
              <p>{t("publicOffer.paragraph17")}</p>
              <p>{t("publicOffer.paragraph18")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading7")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph19")}</p>
              <p>{t("publicOffer.paragraph20")}</p>
              <p>{t("publicOffer.paragraph21")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading8")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph22")}</p>
              <p>{t("publicOffer.paragraph23")}</p>
              <p>{t("publicOffer.paragraph24")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading9")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph25")}</p>
              <p>{t("publicOffer.paragraph26")}</p>
              <p>{t("publicOffer.paragraph27")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading10")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph28")}</p>
              <p>{t("publicOffer.paragraph29")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading11")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph30")}</p>
              <p>{t("publicOffer.paragraph31")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading12")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph32")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading13")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph33")}</p>
              <p>{t("publicOffer.paragraph34")}</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">{t("publicOffer.sectionHeading14")}</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>{t("publicOffer.paragraph35")}</p>
              <p>{t("publicOffer.paragraph36")}</p>
              <p>{t("publicOffer.paragraph37")}</p>
              <p>{t("publicOffer.paragraph38")}</p>
              <p>{t("publicOffer.paragraph39")}</p>
              <p>Telegram: @PSY_Center</p>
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

export default OfertaPage;
