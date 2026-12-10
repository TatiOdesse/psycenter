import { ArrowLeft } from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import SiteHeader from '@/components/SiteHeader';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useTranslation } from '@/i18n/useTranslation';
import TranslatedText from '@/components/TranslatedText';
import ActionButton from '@/components/ActionButton';
import { PK_CATS, PK_PRICE, PK_PRICE_EUR, PK_BUY, PRAKTYKUMY, PK_STRUCTURE } from '@/content/practicum';

function PraktykumPage() {
  const { hash } = useLocation();
  const isCatalogView = hash === '#catalog';
  const { t } = useTranslation();
  const [cat, setCat] = React.useState('all');
  const [structureOpen, setStructureOpen] = React.useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#structure' ? 'structure' : '');
  React.useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#structure') setStructureOpen('structure');
    };
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);
  const list = cat === 'all' ? PRAKTYKUMY : PRAKTYKUMY.filter((x) => x.cat === cat);
  const ready = PRAKTYKUMY.filter((x) => x.status === 'ready').length;

  return (
    <>
      <Helmet>
        <title>{t("practicum.metaTitle")}</title>
        <meta name="description" content={t("practicum.metaDescription")} />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">

        <SiteHeader />

        {!isCatalogView && (
          <section className="mx-auto max-w-[900px] px-6 py-20 lg:py-24 text-center">
            <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-4">PSY.THERAPY</p>
            <h1 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.1] tracking-tight"><TranslatedText translationKey="practicum.heading" /><br/><em><TranslatedText translationKey="practicum.emphasis" /></em>
            </h1>
            <p className="mt-6 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[640px] mx-auto"><TranslatedText translationKey="practicum.paragraph" /></p>
            <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-y border-[hsl(var(--border))] py-4 text-[11px] tracking-[0.15em] text-[hsl(var(--muted-foreground))]">
              <span><TranslatedText translationKey="practicum.label" /></span>
              <span><TranslatedText translationKey="practicum.label2" /></span>
              <span className="text-[hsl(var(--foreground))]"><TranslatedText translationKey={PK_PRICE} /> <span className="text-[hsl(var(--muted-foreground))]">{PK_PRICE_EUR}</span></span>
            </div>
            <div className="mt-8 mx-auto max-w-[620px] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] px-6 py-5">
              <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="practicum.comingSoonNotice" /></p>
              <div className="mt-4">
                <ActionButton asChild variant="outline" size="compact"><Link to="/#contact"><TranslatedText translationKey="common.leaveRequest" /></Link></ActionButton>
              </div>
            </div>
            <div className="mt-8">
              <ActionButton asChild variant="outline" size="default"><Link to="/praktykum#catalog"><TranslatedText translationKey="practicum.link2" /></Link></ActionButton>
            </div>
          </section>
        )}

        {isCatalogView && (
          <section id="catalog" className="border-t border-[hsl(var(--border))] mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
            <div className="catalog-view-back">
              <ActionButton asChild variant="link" size="compact">
                <Link to="/praktykum"><ArrowLeft aria-hidden="true" /><TranslatedText translationKey="common.back" /></Link>
              </ActionButton>
            </div>
            <div className="text-center mb-10">
              <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3"><TranslatedText translationKey="common.catalog" /></p>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light"><TranslatedText translationKey="practicum.sectionHeading" /></h2>
              <p className="mt-3 text-xs text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="practicum.paragraph2" />{ready}<TranslatedText translationKey="practicum.paragraph3" />{PRAKTYKUMY.length - ready}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-10">
              <ActionButton variant="filter" size="compact" selected={cat === 'all'} type="button" onClick={() => setCat('all')}
                ><TranslatedText translationKey="practicum.button" /></ActionButton>
              {PK_CATS.map((c) => (
                <ActionButton variant="filter" size="compact" selected={cat === c.id} key={c.id} type="button" onClick={() => setCat(c.id)}
                  >
                  <TranslatedText translationKey={c.label} className="uppercase" />
                </ActionButton>
              ))}
            </div>

            <div className="grid gap-px bg-[hsl(var(--border))] border border-[hsl(var(--border))] md:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <div key={p.id} className="bg-white p-7 flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="text-[9px] tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
                      <TranslatedText translationKey={(PK_CATS.find((c) => c.id === p.cat) || {}).label} />
                    </span>
                    <span className={'shrink-0 text-[9px] tracking-[0.15em] px-2 py-1 border ' + (p.status === 'ready' ? 'border-[hsl(var(--foreground))] text-[hsl(var(--foreground))]' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]')}>
                      <TranslatedText translationKey={p.status === 'ready' ? "practicum.label3" : "common.comingSoon"} />
                    </span>
                  </div>
                  <h3 className="font-display text-lg mb-2 leading-snug"><TranslatedText translationKey={p.title} /></h3>
                  <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] mb-5"><TranslatedText translationKey={p.desc} /></p>
                  <div className="mt-auto">
                    <p className="text-[10px] tracking-[0.12em] text-[hsl(var(--muted-foreground))] mb-3"><TranslatedText translationKey="practicum.paragraph4" /></p>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm"><TranslatedText translationKey={PK_PRICE} /> <span className="text-[hsl(var(--muted-foreground))] text-xs">{PK_PRICE_EUR}</span></span>
                      {p.status === 'ready' ? (
                        <ActionButton asChild variant="outline" size="compact"><a href={PK_BUY + '?start=pk' + p.id} target="_blank" rel="noopener noreferrer" ><TranslatedText translationKey="common.getAccess" /></a></ActionButton>
                      ) : (
                        <span className="border border-[hsl(var(--border))] px-4 py-2 text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))]"><TranslatedText translationKey="common.comingSoon" /></span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {!isCatalogView && (
          <section id="structure" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--secondary))] py-20 lg:py-24">
            <div className="mx-auto max-w-[900px] px-6">
              <div className="text-center mb-12">
                <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3"><TranslatedText translationKey="practicum.paragraph5" /></p>
                <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light"><TranslatedText translationKey="practicum.sectionHeading2" /></h2>
              </div>
              <Accordion type="single" collapsible className="course-structure"
                value={structureOpen} onValueChange={setStructureOpen}>
                <AccordionItem value="structure" className="border-0">
                  <AccordionTrigger className="course-structure__trigger">
                    <span><TranslatedText translationKey="practicum.structureToggle" /></span>
                    <span className="course-structure__count" aria-hidden="true">{String(PK_STRUCTURE.length).padStart(2, '0')}</span>
                  </AccordionTrigger>
                  <AccordionContent className="course-structure__content">
                    <ol className="space-y-0">
                      {PK_STRUCTURE.map((s, i) => (
                        <li key={s} className="flex gap-6 items-baseline border-b border-[hsl(var(--border))] py-5 last:border-0">
                          <span className="font-display text-2xl text-[hsl(var(--muted-foreground))]/40 w-10 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                          <span className="text-sm leading-relaxed"><TranslatedText translationKey={s} /></span>
                        </li>
                      ))}
                    </ol>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </section>
        )}

        {!isCatalogView && (
          <section className="border-t border-[hsl(var(--border))] py-20 lg:py-24">
            <div className="mx-auto max-w-[680px] px-6 text-center">
              <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3"><TranslatedText translationKey="practicum.paragraph6" /></p>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light mb-5"><TranslatedText translationKey="practicum.sectionHeading3" /></h2>
              <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] mb-8"><TranslatedText translationKey="practicum.paragraph7" /></p>
              <ActionButton asChild variant="outline" size="default"><Link to="/mental-panacea" ><TranslatedText translationKey="practicum.link3" /></Link></ActionButton>
              <p className="mt-12 text-xs leading-relaxed text-[hsl(var(--muted-foreground))] border-t border-[hsl(var(--border))] pt-8"><TranslatedText translationKey="practicum.paragraph8" /></p>
            </div>
          </section>
        )}

        <footer className="border-t border-[hsl(var(--border))] py-8 text-center text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
          <Link to="/">PSYCENTER</Link>
        </footer>
      </div>
    </>
  );
}

export default PraktykumPage;
