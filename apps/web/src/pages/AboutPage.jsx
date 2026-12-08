import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import TranslatedText from '@/components/TranslatedText';
import ActionButton from '@/components/ActionButton';
import LanguageSwitch from '@/components/LanguageSwitch';

function AboutPage() {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>{t("about.metaTitle")}</title>
        <meta name="description" content={t("about.metaDescription")} />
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

        <section className="mx-auto max-w-[760px] px-6 py-20 lg:py-24">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-5 text-center"><TranslatedText translationKey="about.paragraph" /></p>
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-light leading-[1.1] text-center mb-12"><TranslatedText translationKey="about.heading" /> <em><TranslatedText translationKey="about.emphasis" /></em></h1>
          <div className="space-y-5 text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]">
            <p><TranslatedText translationKey="about.paragraph2" /></p>
            <p><TranslatedText translationKey="about.paragraph3" /></p>
            <p><TranslatedText translationKey="about.paragraph4" /></p>
            <p><TranslatedText translationKey="about.paragraph5" /></p>
            <p><TranslatedText translationKey="about.paragraph6" /></p>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/30">
          <div className="mx-auto max-w-[760px] px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light mb-8"><TranslatedText translationKey="about.sectionHeading" /></h2>
            <ul className="space-y-3 text-[15px] leading-[1.7]">
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label" /></span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label2" /></span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label3" /></span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label4" /></span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label5" /></span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label6" /></span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label7" /></span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label8" /></span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span><TranslatedText translationKey="about.label9" /></span></li>
            </ul>
            <div className="mt-12 border-t border-[hsl(var(--border))] pt-8">
              <h3 className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-4"><TranslatedText translationKey="about.subheading" /></h3>
              <p className="text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="about.paragraph7" /></p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[760px] px-6 py-16 lg:py-20">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light mb-8"><TranslatedText translationKey="about.sectionHeading2" /></h2>
          <ul className="space-y-3 text-[15px] leading-[1.7] text-[hsl(var(--muted-foreground))]">
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label10" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label11" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label12" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label13" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label14" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label15" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label16" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label17" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label18" /></span></li>
            <li className="flex gap-3"><span>·</span><span><TranslatedText translationKey="about.label19" /></span></li>
          </ul>
        </section>

        <section className="border-t border-[hsl(var(--border))]">
          <div className="mx-auto max-w-[1000px] px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light mb-10 text-center"><TranslatedText translationKey="about.sectionHeading3" /></h2>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3"><TranslatedText translationKey="about.subheading2" /></h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="about.paragraph8" /></p>
              </div>
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3"><TranslatedText translationKey="about.subheading3" /></h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="about.paragraph9" /></p>
              </div>
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3"><TranslatedText translationKey="about.subheading4" /></h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="about.paragraph10" /></p>
              </div>
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3"><TranslatedText translationKey="about.subheading5" /></h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="about.paragraph11" /></p>
              </div>
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3"><TranslatedText translationKey="about.subheading6" /></h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="about.paragraph12" /></p>
              </div>
            </div>
            <div className="mt-14 text-center">
              <ActionButton asChild variant="outline" size="default"><Link to="/#contact" ><TranslatedText translationKey="about.link" /></Link></ActionButton>
            </div>
          </div>
        </section>

        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} <TranslatedText translationKey="common.author" /> · PSYcenter
        </footer>
      </div>
    </>
  );
}

export default AboutPage;
