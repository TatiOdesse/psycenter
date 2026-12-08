import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import TranslatedText from '@/components/TranslatedText';
import ActionButton from '@/components/ActionButton';
import LanguageSwitch from '@/components/LanguageSwitch';
import { TRANSY } from '@/content/trances';

function TransyPage() {
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t("trances.metaTitle")}</title>
        <meta name="description" content={t("trances.metaDescription")} />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <div className="border-b border-[hsl(var(--border))] bg-white py-2 text-center text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="common.tagline" /></div>
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <nav className="hidden items-center gap-6 lg:flex">
              <a href="#free" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="trances.link" /></a>
              <a href="#list" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="trances.link2" /></a>
              <Link to="/praktykum" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="trances.link3" /></Link>
            </nav>
            <div className="flex items-center gap-6">
              <LanguageSwitch />
              <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="common.backHome" /></Link>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-[880px] px-6 py-20 lg:py-24 text-center">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-4">PSY.THERAPY</p>
          <h1 className="font-display text-[clamp(2.4rem,5.5vw,4rem)] font-light leading-[1.1] tracking-tight"><TranslatedText translationKey="trances.heading" /><br/><em><TranslatedText translationKey="trances.emphasis" /></em>
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[620px] mx-auto"><TranslatedText translationKey="trances.paragraph" /></p>
          <div className="mt-8">
            <ActionButton asChild variant="outline" size="default"><a href="#free" ><TranslatedText translationKey="trances.link" /></a></ActionButton>
          </div>
        </section>

        <section id="free" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--secondary))] py-20 lg:py-24">
          <div className="mx-auto max-w-[680px] px-6 text-center">
            <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3"><TranslatedText translationKey="trances.paragraph2" /></p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light mb-5"><TranslatedText translationKey="trances.sectionHeading" /></h2>
            <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] mb-8"><TranslatedText translationKey="trances.paragraph3" /></p>
            <span className="inline-block border border-[hsl(var(--border))] px-10 py-3.5 text-[11px] tracking-[0.25em] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="common.comingSoon" /></span>
          </div>
        </section>

        <section id="list" className="border-t border-[hsl(var(--border))] mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
          <div className="text-center mb-12">
            <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3"><TranslatedText translationKey="trances.paragraph4" /></p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light"><TranslatedText translationKey="trances.sectionHeading2" /></h2>
          </div>
          <div className="grid gap-px bg-[hsl(var(--border))] border border-[hsl(var(--border))] md:grid-cols-2">
            {TRANSY.map((x) => (
              <div key={x.t} className="bg-white p-8 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-display text-lg leading-snug"><TranslatedText translationKey={x.t} /></h3>
                  <span className="shrink-0 text-[9px] tracking-[0.15em] px-2 py-1 border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="common.comingSoon" /></span>
                </div>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey={x.d} /></p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="trances.paragraph5" /></p>
        </section>

        <section className="border-t border-[hsl(var(--border))] py-20 lg:py-24">
          <div className="mx-auto max-w-[680px] px-6 text-center">
            <p className="text-xs leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="trances.paragraph6" /></p>
          </div>
        </section>

        <footer className="border-t border-[hsl(var(--border))] py-8 text-center text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
          <Link to="/">PSYCENTER</Link>
        </footer>
      </div>
    </>
  );
}

export default TransyPage;
