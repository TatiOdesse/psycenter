import { ArrowLeft, Wind, Moon, Sun, Heart } from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import SiteHeader from '@/components/SiteHeader';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import TranslatedText from '@/components/TranslatedText';
import ActionButton from '@/components/ActionButton';
import { TRANSY } from '@/content/trances';

const tranceIcons = [Wind, Moon, Sun, Heart];

function TransyPage() {
  const { hash } = useLocation();
  const isCollectionView = hash === '#list';
  const { t } = useTranslation();
  return (
    <>
      <Helmet>
        <title>{t("trances.metaTitle")}</title>
        <meta name="description" content={t("trances.metaDescription")} />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">

        <SiteHeader />

        {!isCollectionView && (
          <section className="mx-auto max-w-[880px] px-6 py-20 lg:py-24 text-center">
            <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-4">PSY.THERAPY</p>
            <h1 className="font-display text-[clamp(2.4rem,5.5vw,4rem)] font-light leading-[1.1] tracking-tight"><TranslatedText translationKey="trances.heading" /><br/><em><TranslatedText translationKey="trances.emphasis" /></em>
            </h1>
            <p className="mt-6 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[620px] mx-auto"><TranslatedText translationKey="trances.paragraph" /></p>
            <div className="mt-8 mx-auto max-w-[620px] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-6 py-5">
              <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="trances.comingSoonNotice" /></p>
              <div className="mt-4">
                <ActionButton asChild variant="outline" size="compact"><Link to="/#contact"><TranslatedText translationKey="common.leaveRequest" /></Link></ActionButton>
              </div>
            </div>
            <div className="collection-actions mt-8">
              <ActionButton asChild variant="outline" size="default"><a href="#free" ><TranslatedText translationKey="trances.link" /></a></ActionButton>
              <ActionButton asChild variant="link"><Link to="/transy#list"><TranslatedText translationKey="trances.viewCollection" /></Link></ActionButton>
            </div>
          </section>
        )}

        {!isCollectionView && (
          <section id="free" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--secondary))] py-20 lg:py-24">
            <div className="mx-auto max-w-[680px] px-6 text-center">
              <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3"><TranslatedText translationKey="trances.paragraph2" /></p>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light mb-5"><TranslatedText translationKey="trances.sectionHeading" /></h2>
              <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] mb-8"><TranslatedText translationKey="trances.paragraph3" /></p>
              <span className="inline-block border border-[hsl(var(--border))] px-10 py-3.5 text-[11px] tracking-[0.25em] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="common.comingSoon" /></span>
            </div>
          </section>
        )}

        {isCollectionView && (
          <section id="list" className="border-t border-[hsl(var(--border))] mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
            <div className="catalog-view-back">
              <ActionButton asChild variant="link" size="compact">
                <Link to="/transy"><ArrowLeft aria-hidden="true" /><TranslatedText translationKey="common.back" /></Link>
              </ActionButton>
            </div>
            <div className="text-center mb-12">
              <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3"><TranslatedText translationKey="trances.paragraph4" /></p>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light"><TranslatedText translationKey="trances.sectionHeading2" /></h2>
            </div>
            <Accordion type="multiple" defaultValue={[TRANSY[0].t]} className="trance-collection">
              {TRANSY.map((trance, index) => {
                const Icon = tranceIcons[index % tranceIcons.length];
                return (
                  <AccordionItem key={trance.t} value={trance.t} className="trance-card">
                    <div className="trance-card__topline">
                      <span className="trance-card__icon" aria-hidden="true"><Icon /></span>
                      <span className="trance-card__status"><TranslatedText translationKey="common.comingSoon" /></span>
                    </div>
                    <AccordionTrigger className="trance-card__trigger">
                      <span className="trance-card__title"><TranslatedText translationKey={trance.t} /></span>
                    </AccordionTrigger>
                    <AccordionContent className="trance-card__content">
                      <p><TranslatedText translationKey={trance.d} /></p>
                    </AccordionContent>
                    <div className="trance-card__footer">
                      <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                      <span><TranslatedText translationKey="trances.practiceDetails" /></span>
                    </div>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </section>
        )}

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
