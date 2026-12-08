import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { PK_CATS, PK_PRICE, PK_PRICE_EUR, PK_BUY, PRAKTYKUMY, PK_STRUCTURE } from '@/content/practicum';

function PraktykumPage() {
  const [cat, setCat] = React.useState('all');
  const list = cat === 'all' ? PRAKTYKUMY : PRAKTYKUMY.filter((x) => x.cat === cat);
  const ready = PRAKTYKUMY.filter((x) => x.status === 'ready').length;

  return (
    <>
      <Helmet>
        <title>Міні-курси-практикуми з психосоматики — PSYcenter</title>
        <meta name="description" content="Міні-курси-практикуми з психосоматики від Тетяни Виходцевої. Проходження до 7 днів, доступ 60 днів, 490 грн." />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <div className="border-b border-[hsl(var(--border))] bg-white py-2 text-center text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))]">
          PSYCENTER · ПСИХОЛОГІЯ · ПСИХОТЕРАПІЯ · ОСВІТА
        </div>
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <nav className="hidden items-center gap-6 lg:flex">
              <a href="#catalog" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">КАТАЛОГ</a>
              <a href="#structure" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">СТРУКТУРА</a>
              <Link to="/mental-panacea" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">MENTAL PANACEA</Link>
            </nav>
            <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">← НА ГОЛОВНУ</Link>
          </div>
        </header>

        <section className="mx-auto max-w-[900px] px-6 py-20 lg:py-24 text-center">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-4">PSY.THERAPY</p>
          <h1 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-light leading-[1.1] tracking-tight">
            Міні-курси-практикуми<br/><em>з психосоматики</em>
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[640px] mx-auto">
            Дослідження життєвого та емоційного контексту, що супроводжує симптом, — після необхідного медичного обстеження. Кожен практикум побудований за єдиною структурою і має власний тематичний матеріал, питання та гіпнотичний транс.
          </p>
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-y border-[hsl(var(--border))] py-4 text-[11px] tracking-[0.15em] text-[hsl(var(--muted-foreground))]">
            <span>ПРОХОДЖЕННЯ — ДО 7 ДНІВ</span>
            <span>ДОСТУП — 60 ДНІВ</span>
            <span className="text-[hsl(var(--foreground))]">{PK_PRICE} <span className="text-[hsl(var(--muted-foreground))]">{PK_PRICE_EUR}</span></span>
          </div>
          <div className="mt-8">
            <a href="#catalog" className="border border-[hsl(var(--foreground))] px-8 py-3 text-[11px] tracking-[0.25em] transition-all hover:bg-[hsl(var(--foreground))] hover:text-white">
              ОБРАТИ ТЕМУ
            </a>
          </div>
        </section>

        <section id="catalog" className="border-t border-[hsl(var(--border))] mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
          <div className="text-center mb-10">
            <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3">КАТАЛОГ</p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light">Оберіть свою тему</h2>
            <p className="mt-3 text-xs text-[hsl(var(--muted-foreground))]">Доступно зараз: {ready} · Готується: {PRAKTYKUMY.length - ready}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            <button type="button" onClick={() => setCat('all')}
              className={'px-4 py-2 text-[10px] tracking-[0.15em] border transition-all ' + (cat === 'all' ? 'bg-[hsl(var(--foreground))] text-white border-[hsl(var(--foreground))]' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--foreground))]')}>
              ВСІ
            </button>
            {PK_CATS.map((c) => (
              <button key={c.id} type="button" onClick={() => setCat(c.id)}
                className={'px-4 py-2 text-[10px] tracking-[0.15em] border transition-all ' + (cat === c.id ? 'bg-[hsl(var(--foreground))] text-white border-[hsl(var(--foreground))]' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--foreground))]')}>
                {c.label.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="grid gap-px bg-[hsl(var(--border))] border border-[hsl(var(--border))] md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <div key={p.id} className="bg-white p-7 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-[9px] tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
                    {(PK_CATS.find((c) => c.id === p.cat) || {}).label}
                  </span>
                  <span className={'shrink-0 text-[9px] tracking-[0.15em] px-2 py-1 border ' + (p.status === 'ready' ? 'border-[hsl(var(--foreground))] text-[hsl(var(--foreground))]' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]')}>
                    {p.status === 'ready' ? 'ДОСТУПНИЙ' : 'ГОТУЄТЬСЯ'}
                  </span>
                </div>
                <h3 className="font-display text-lg mb-2 leading-snug">{p.title}</h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] mb-5">{p.desc}</p>
                <div className="mt-auto">
                  <p className="text-[10px] tracking-[0.12em] text-[hsl(var(--muted-foreground))] mb-3">
                    ПРОХОДЖЕННЯ — ДО 7 ДНІВ · ДОСТУП — 60 ДНІВ
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm">{PK_PRICE} <span className="text-[hsl(var(--muted-foreground))] text-xs">{PK_PRICE_EUR}</span></span>
                    {p.status === 'ready' ? (
                      <a href={PK_BUY + '?start=pk' + p.id} target="_blank" rel="noopener noreferrer" className="border border-[hsl(var(--foreground))] px-4 py-2 text-[10px] tracking-[0.2em] transition-all hover:bg-[hsl(var(--foreground))] hover:text-white">
                        ОТРИМАТИ ДОСТУП
                      </a>
                    ) : (
                      <span className="border border-[hsl(var(--border))] px-4 py-2 text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))]">ГОТУЄТЬСЯ</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="structure" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--secondary))] py-20 lg:py-24">
          <div className="mx-auto max-w-[900px] px-6">
            <div className="text-center mb-12">
              <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3">ЄДИНА СТРУКТУРА</p>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light">Із чого складається кожен практикум</h2>
            </div>
            <ol className="space-y-0 border-t border-[hsl(var(--border))]">
              {PK_STRUCTURE.map((s, i) => (
                <li key={s} className="flex gap-6 items-baseline border-b border-[hsl(var(--border))] py-4">
                  <span className="font-display text-2xl text-[hsl(var(--muted-foreground))]/40 w-10 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm leading-relaxed">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] py-20 lg:py-24">
          <div className="mx-auto max-w-[680px] px-6 text-center">
            <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3">НАСТУПНИЙ КРОК</p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light mb-5">Ментальна панацея</h2>
            <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] mb-8">
              Практикум дає спосіб дослідити одну тему. Якщо ви побачили, що тем більше й вони повʼязані між собою, — далі працюємо глибше у флагманській програмі.
            </p>
            <Link to="/mental-panacea" className="inline-block border border-[hsl(var(--foreground))] px-10 py-3.5 text-[11px] tracking-[0.25em] transition-all hover:bg-[hsl(var(--foreground))] hover:text-white">
              ПРО ПРОГРАМУ
            </Link>
            <p className="mt-12 text-xs leading-relaxed text-[hsl(var(--muted-foreground))] border-t border-[hsl(var(--border))] pt-8">
              psy.therapy — авторський інтегративний підхід до психологічної та гіпнотерапевтичної роботи, розроблений Тетяною Виходцевою. Практикум не є медичною діагностикою і не замінює медичну допомогу чи індивідуальну психотерапію. Якщо симптом потребує лікаря — зверніться до лікаря.
            </p>
          </div>
        </section>

        <footer className="border-t border-[hsl(var(--border))] py-8 text-center text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
          <Link to="/">PSYCENTER</Link>
        </footer>
      </div>
    </>
  );
}

export default PraktykumPage;
