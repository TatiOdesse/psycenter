import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import TranslatedText from '@/components/TranslatedText';
import ActionButton from '@/components/ActionButton';
import LanguageSwitch from '@/components/LanguageSwitch';

function MentalPanaceaPage() {
  const { t } = useTranslation();

  const recog = [
    "mentalPanacea.recog1",
    "mentalPanacea.recog2",
    "mentalPanacea.recog3"
  ];
  const circles = [
    "mentalPanacea.circles1",
    "mentalPanacea.circles2",
    "mentalPanacea.circles3",
    "mentalPanacea.circles4",
    "mentalPanacea.circles5",
    "mentalPanacea.circles6"
  ];
  const steps = [
    [
      "mentalPanacea.step1Title",
      "mentalPanacea.step1Description"
    ],
    [
      "mentalPanacea.step2Title",
      "mentalPanacea.step2Description"
    ],
    [
      "mentalPanacea.step3Title",
      "mentalPanacea.step3Description"
    ],
    [
      "mentalPanacea.step4Title",
      "mentalPanacea.step4Description"
    ],
    [
      "mentalPanacea.step5Title",
      "mentalPanacea.step5Description"
    ]
  ];
  return (
    <>
      <Helmet>
        <title>{t("mentalPanacea.metaTitle")}</title>
        <meta name="description" content={t("mentalPanacea.metaDescription")} />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <div className="border-b border-[hsl(var(--border))] bg-white py-2 text-center text-[9px] tracking-[0.3em] text-[hsl(var(--muted-foreground))]">
          <TranslatedText translationKey="common.tagline" />
        </div>
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <div className="flex items-center gap-6">
              <LanguageSwitch className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors" />
              <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="common.backHome" /></Link>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-[820px] px-6 pt-20 pb-16 lg:pt-28 text-center">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-7">MENTAL PANACEA</p>
          <h1 className="font-display text-[clamp(2.3rem,5.5vw,3.4rem)] font-light leading-[1.15] mb-5"><TranslatedText translationKey="mentalPanacea.heading" /></h1>
          <p className="font-display text-[clamp(1.1rem,2.4vw,1.5rem)] font-light text-[hsl(var(--muted-foreground))] mb-10"><TranslatedText translationKey="mentalPanacea.paragraph" /></p>
          <p className="text-[16px] leading-[1.9] text-[hsl(var(--muted-foreground))] max-w-[640px] mx-auto"><TranslatedText translationKey="mentalPanacea.paragraph2" /></p>
        </section>

        <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
          <div className="mx-auto max-w-[720px] px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(1.6rem,3.5vw,2.1rem)] font-light text-center mb-10"><TranslatedText translationKey="mentalPanacea.sectionHeading" /></h2>
            <ul className="space-y-6">
              {recog.map((r, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-[hsl(var(--accent))]"></span>
                  <span className="text-[16px] leading-[1.85]"><TranslatedText translationKey={r} /></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-[780px] px-6 py-16 lg:py-24">
          <h2 className="font-display text-[clamp(1.5rem,3.2vw,2rem)] font-light leading-[1.35] mb-8"><TranslatedText translationKey="mentalPanacea.sectionHeading2" /></h2>
          <div className="space-y-6 text-[16px] leading-[1.95] text-[hsl(var(--muted-foreground))]">
            <p><TranslatedText translationKey="mentalPanacea.paragraph3" /></p>
            <p><TranslatedText translationKey="mentalPanacea.paragraph4" /></p>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {circles.map((c, i) => (
              <span key={i} className="border border-[hsl(var(--border))] px-5 py-2 text-[11px] tracking-[0.15em] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey={c} /></span>
            ))}
          </div>
        </section>

        <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
          <div className="mx-auto max-w-[820px] px-6 py-16 lg:py-24">
            <h2 className="font-display text-[clamp(1.7rem,3.6vw,2.3rem)] font-light text-center mb-14"><TranslatedText translationKey="mentalPanacea.sectionHeading3" /></h2>
            <div className="space-y-0">
              {steps.map((s, i) => (
                <div key={i} className="flex gap-6 md:gap-10 items-baseline border-t border-[hsl(var(--border))] py-7">
                  <span className="font-display text-[1.6rem] font-light text-[hsl(var(--muted-foreground))] w-[42px] shrink-0">{"0" + (i + 1)}</span>
                  <div>
                    <h3 className="font-display text-[1.25rem] font-light mb-2"><TranslatedText translationKey={s[0]} /></h3>
                    <p className="text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey={s[1]} /></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[900px] px-6 py-16 lg:py-24">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="font-display text-[1.5rem] font-light mb-7"><TranslatedText translationKey="mentalPanacea.sectionHeading4" /></h2>
              <ul className="space-y-4 text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]">
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label" /></span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label2" /></span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label3" /></span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label4" /></span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label5" /></span></li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[1.5rem] font-light mb-7"><TranslatedText translationKey="mentalPanacea.sectionHeading5" /></h2>
              <ul className="space-y-4 text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]">
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label6" /></span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label7" /></span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label8" /></span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="mentalPanacea.label9" /></span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[780px] px-6 py-16 lg:py-24 text-center">
          <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-8"><TranslatedText translationKey="mentalPanacea.paragraph5" /></p>
          <p className="font-display text-[clamp(1.2rem,2.6vw,1.6rem)] font-light leading-[1.6] mb-8"><TranslatedText translationKey="mentalPanacea.paragraph6" /></p>
          <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))] max-w-[620px] mx-auto"><TranslatedText translationKey="mentalPanacea.paragraph7" /></p>
        </section>

        <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
          <div className="mx-auto max-w-[720px] px-6 py-16 lg:py-20 text-center">
            <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-8"><TranslatedText translationKey="mentalPanacea.paragraph8" /></p>
            <p className="font-display text-[1.4rem] font-light mb-6"><TranslatedText translationKey="common.author" /></p>
            <div className="space-y-4 text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">
              <p><TranslatedText translationKey="mentalPanacea.paragraph9" /></p>
              <p><TranslatedText translationKey="mentalPanacea.paragraph10" /></p>
              <p><TranslatedText translationKey="mentalPanacea.paragraph11" /></p>
            </div>
            <Link to="/about" className="mt-8 inline-block text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] underline underline-offset-4 hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="mentalPanacea.link" /></Link>
          </div>
        </section>

        <section className="mx-auto max-w-[760px] px-6 py-20 lg:py-28 text-center">
          <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-8"><TranslatedText translationKey="mentalPanacea.paragraph12" /></p>
          <p className="font-display text-[clamp(3rem,8vw,4.5rem)] font-light leading-none mb-10">750 €</p>
          <p className="font-display text-[clamp(1.1rem,2.4vw,1.4rem)] font-light leading-[1.6] mb-10 max-w-[560px] mx-auto"><TranslatedText translationKey="mentalPanacea.paragraph13" /></p>
          <ActionButton asChild variant="primary" size="default"><a href="https://t.me/PSY_Center" target="_blank" rel="noopener noreferrer" ><TranslatedText translationKey="mentalPanacea.link2" /></a></ActionButton>
          <p className="mt-12 text-[12px] leading-[1.9] text-[hsl(var(--muted-foreground))] max-w-[620px] mx-auto"><TranslatedText translationKey="mentalPanacea.paragraph14" /></p>
          <p className="mt-6 text-[11px] text-[hsl(var(--muted-foreground))]">
            <Link to="/oferta" className="underline underline-offset-4 hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="mentalPanacea.link3" /></Link>
            <span className="mx-3">·</span>
            <Link to="/privacy" className="underline underline-offset-4 hover:text-[hsl(var(--foreground))] transition-colors"><TranslatedText translationKey="mentalPanacea.link4" /></Link>
          </p>
        </section>

        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          <TranslatedText translationKey="mentalPanacea.text" />
        </footer>
      </div>
    </>
  );
}

export default MentalPanaceaPage;
