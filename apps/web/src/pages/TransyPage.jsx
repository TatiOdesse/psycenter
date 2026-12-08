import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { TRANSY } from '@/content/trances';

function TransyPage() {
  return (
    <>
      <Helmet>
        <title>Гіпнотичні транси — PSYcenter</title>
        <meta name="description" content="Гіпнотичні транси від Тетяни Виходцевої: тривога, сон, відновлення ресурсу, робота з тілесним симптомом." />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <div className="border-b border-[hsl(var(--border))] bg-white py-2 text-center text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))]">
          PSYCENTER · ПСИХОЛОГІЯ · ПСИХОТЕРАПІЯ · ОСВІТА
        </div>
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <nav className="hidden items-center gap-6 lg:flex">
              <a href="#free" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">СПРОБУВАТИ БЕЗКОШТОВНО</a>
              <a href="#list" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">ТРАНСИ</a>
              <Link to="/praktykum" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">МІНІ-КУРСИ</Link>
            </nav>
            <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">← НА ГОЛОВНУ</Link>
          </div>
        </header>

        <section className="mx-auto max-w-[880px] px-6 py-20 lg:py-24 text-center">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-4">PSY.THERAPY</p>
          <h1 className="font-display text-[clamp(2.4rem,5.5vw,4rem)] font-light leading-[1.1] tracking-tight">
            Гіпнотичні<br/><em>транси</em>
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-[hsl(var(--muted-foreground))] max-w-[620px] mx-auto">
            Транс — це не сон і не втрата контролю. Це стан, у якому увага переходить від постійного аналізу до безпосереднього спостереження тіла, образів і асоціацій. Ви чуєте, розумієте і можете зупинитися будь-якої миті.
          </p>
          <div className="mt-8">
            <a href="#free" className="border border-[hsl(var(--foreground))] px-8 py-3 text-[11px] tracking-[0.25em] transition-all hover:bg-[hsl(var(--foreground))] hover:text-white">
              СПРОБУВАТИ БЕЗКОШТОВНО
            </a>
          </div>
        </section>

        <section id="free" className="border-t border-[hsl(var(--border))] bg-[hsl(var(--secondary))] py-20 lg:py-24">
          <div className="mx-auto max-w-[680px] px-6 text-center">
            <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3">БЕЗКОШТОВНО</p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light mb-5">Почніть із пробного трансу</h2>
            <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))] mb-8">
              Повноцінний транс, доступний усім. Послухайте його у спокійній обстановці — і ви зрозумієте, чи підходить вам такий формат роботи.
            </p>
            <span className="inline-block border border-[hsl(var(--border))] px-10 py-3.5 text-[11px] tracking-[0.25em] text-[hsl(var(--muted-foreground))]">ГОТУЄТЬСЯ</span>
          </div>
        </section>

        <section id="list" className="border-t border-[hsl(var(--border))] mx-auto max-w-[1200px] px-6 py-20 lg:py-24">
          <div className="text-center mb-12">
            <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-3">КОЛЕКЦІЯ</p>
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-light">Транси за темами</h2>
          </div>
          <div className="grid gap-px bg-[hsl(var(--border))] border border-[hsl(var(--border))] md:grid-cols-2">
            {TRANSY.map((x) => (
              <div key={x.t} className="bg-white p-8 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-display text-lg leading-snug">{x.t}</h3>
                  <span className="shrink-0 text-[9px] tracking-[0.15em] px-2 py-1 border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]">ГОТУЄТЬСЯ</span>
                </div>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-[hsl(var(--muted-foreground))]">Колекція поповнюється. Пробний транс уже доступний вище.</p>
        </section>

        <section className="border-t border-[hsl(var(--border))] py-20 lg:py-24">
          <div className="mx-auto max-w-[680px] px-6 text-center">
            <p className="text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
              Транси не є медичною процедурою і не замінюють лікування. Не слухайте за кермом, під час керування технікою або в ситуаціях, що потребують уваги. Якщо у вас епілепсія, психотичні стани або ви проходите психіатричне лікування — спершу порадьтеся з лікарем.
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

export default TransyPage;
