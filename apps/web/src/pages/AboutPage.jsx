import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

function AboutPage() {
  const [lang, setLang] = React.useState(() => {
    try { return localStorage.getItem("psy_lang") || "ua"; } catch (e) { return "ua"; }
  });
  const L = (ua, ru) => (lang === "ru" ? ru : ua);
  const toggle = () => {
    const next = lang === "ua" ? "ru" : "ua";
    setLang(next);
    try { localStorage.setItem("psy_lang", next); } catch (e) {}
  };
  return (
    <>
      <Helmet>
        <title>{L("Про мене | Тетяна Виходцева, PSYcenter", "Обо мне | Татьяна Выходцева, PSYcenter")}</title>
        <meta name="description" content="Тетяна Виходцева: клінічний психолог-гіпнотерапевт, автор підходу psy.therapy. Понад 12 років практики." />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <div className="border-b border-[hsl(var(--border))] bg-white py-2 text-center text-[9px] tracking-[0.3em] text-[hsl(var(--muted-foreground))]">
          {L("PSYCENTER · ПСИХОЛОГІЯ · ПСИХОТЕРАПІЯ · ОСВІТА", "PSYCENTER · ПСИХОЛОГИЯ · ПСИХОТЕРАПИЯ · ОБРАЗОВАНИЕ")}
        </div>
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <div className="flex items-center gap-6">
              <button type="button" onClick={toggle} className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
                {lang === "ua" ? "RU" : "UA"}
              </button>
              <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">{L("← НА ГОЛОВНУ", "← НА ГЛАВНУЮ")}</Link>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-[760px] px-6 py-20 lg:py-24">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-5 text-center">{L("ПРО МЕНЕ", "ОБО МНЕ")}</p>
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-light leading-[1.1] text-center mb-12">{L("Тетяна", "Татьяна")} <em>{L("Виходцева", "Выходцева")}</em></h1>
          <div className="space-y-5 text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]">
            <p>{L(`Я Тетяна Виходцева, клінічний психолог-гіпнотерапевт. Моя мета: допомагати людям виходити з важких станів, у яких вони можуть перебувати роками й навіть десятиліттями.`, `Я Татьяна Выходцева, клинический психолог-гипнотерапевт. Моя цель: помогать людям выходить из тяжёлых состояний, в которых они могут находиться годами и даже десятилетиями.`)}</p>
            <p>{L(`Засновник інформаційного центру психологічної підтримки PSYcenter і автор моделі світосприйняття MBS (MindBodySense).`, `Основатель информационного центра психологической поддержки PSYcenter и автор модели мировосприятия MBS (MindBodySense).`)}</p>
            <p>{L(`За 12 років практики я сформувала свій підхід у роботі з психікою і назвала його просто: psy.therapy. Він ґрунтується на повазі до індивідуального досвіду кожної людини. В його основі лежить моя авторська модель світосприйняття MBS: вона показує, як подія проходить крізь психіку й тіло. MBS показує, psy.therapy працює.`, `За 12 лет практики я сформировала свой подход в работе с психикой и назвала его просто: psy.therapy. Он основан на уважении индивидуального опыта каждого человека. В его основе лежит моя авторская модель мировосприятия MBS: она показывает, как событие проходит через психику и тело. MBS показывает, psy.therapy работает.`)}</p>
            <p>{L(`Цей підхід не намагається вбудувати вас у систему. Він дозволяє вибудувати роботу так, щоб вона підходила саме вам і вашому сприйняттю світу. Мета: щоб вам стало комфортно жити у своєму світі, а не нескінченно адаптуватися до чужого.`, `Этот подход не пытается встроить вас в систему. Он позволяет выстроить работу так, чтобы она подходила именно вам и вашему восприятию мира. Цель: чтобы вам стало комфортно жить в своём мире, а не адаптироваться бесконечно к чужому.`)}</p>
            <p>{L(`Підхід дозволяє працювати глибше, не лише на рівні діалогу, а одразу на рівні станів, почуттів і внутрішніх процесів психіки. Вже після перших сесій багато хто починає інакше відчувати себе і свій стан.`, `Подход позволяет работать глубже, не только на уровне диалога, а сразу на уровне состояний, чувств и внутренних процессов психики. Уже после первых сессий многие начинают по-другому ощущать себя и своё состояние.`)}</p>
          </div>
        </section>

        <section className="border-t border-[hsl(var(--border))] bg-[hsl(var(--secondary))]/30">
          <div className="mx-auto max-w-[760px] px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light mb-8">{L("У чому я можу допомогти", "В чём я могу помочь")}</h2>
            <ul className="space-y-3 text-[15px] leading-[1.7]">
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`тривога, страхи, панічні атаки`, `тревога, страхи, панические атаки`)}</span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`фобії, ОКР`, `фобии, ОКР`)}</span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`депресивні стани`, `депрессивные состояния`)}</span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`хронічний стрес, вигорання, апатія`, `хронический стресс, выгорание, апатия`)}</span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`психосоматика симптомів і захворювань`, `психосоматика симптомов и заболеваний`)}</span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`повторювані стани та реакції`, `повторяющиеся состояния и реакции`)}</span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`внутрішні конфлікти, напруга, «застрягання»`, `внутренние конфликты, напряжение, «застревание»`)}</span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`складні життєві періоди та кризи`, `сложные жизненные периоды и кризисы`)}</span></li>
              <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`стани, які не минають роками, попри спроби розібратися`, `состояния, которые не проходят годами, несмотря на попытки разобраться`)}</span></li>
            </ul>
            <div className="mt-12 border-t border-[hsl(var(--border))] pt-8">
              <h3 className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-4">{L("ДОДАТКОВО НА КОНСУЛЬТАЦІЇ", "ДОПОЛНИТЕЛЬНО НА КОНСУЛЬТАЦИИ")}</h3>
              <p className="text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]">{L(`Пояснюю, як через парадигму наукової психосоматики (ГНМ) формуються симптоми та стани, як вони пов’язані з психікою і що з цим робити на практиці.`, `Объясняю, как через парадигму научной психосоматики (ГНМ) формируются симптомы и состояния, как они связаны с психикой и что с этим делать на практике.`)}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[760px] px-6 py-16 lg:py-20">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light mb-8">{L("Освіта та досвід", "Образование и опыт")}</h2>
          <ul className="space-y-3 text-[15px] leading-[1.7] text-[hsl(var(--muted-foreground))]">
            <li className="flex gap-3"><span>·</span><span>{L(`автор моделі світосприйняття MBS (MindBodySense)`, `автор модели мировосприятия MBS (MindBodySense)`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`засновник інформаційного центру психологічної підтримки PSYcenter`, `основатель информационного центра психологической поддержки PSYcenter`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`вища психологічна освіта: Одеський національний університет ім. І. І. Мечникова, кваліфікація: психолог, викладач психології`, `высшее психологическое образование: Одесский национальный университет им. И. И. Мечникова, квалификация: психолог, преподаватель психологии`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`навчання клінічному гіпнозу: Інститут клінічного гіпнозу, програма ISH`, `обучение клиническому гипнозу: Институт клинического гипноза, программа ISH`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`майстер НЛП: міжнародна сертифікація`, `мастер НЛП: международная сертификация`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`додаткова підготовка: еріксонівський гіпноз, системне моделювання`, `дополнительная подготовка: эриксоновский гипноз, системное моделирование`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`сертифікований учасник семінару з психотерапії та прикладної психології`, `сертифицированный участник семинара по психотерапии и прикладной психологии`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`тривало й ґрунтовно вивчала GNM (германська нова медицина), учасниця конференції з психонейроімунології 2015 з доповіддю про GNM`, `длительно и глубоко изучала GNM (германская новая медицина), участница конференции по психонейроиммунологии 2015 с докладом о GNM`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`автор підходу psy.therapy: робота з психосоматикою через клінічний гіпноз`, `автор подхода psy.therapy: работа с психосоматикой через клинический гипноз`)}</span></li>
            <li className="flex gap-3"><span>·</span><span>{L(`безперервна практика понад 12 років`, `непрерывная практика более 12 лет`)}</span></li>
          </ul>
        </section>

        <section className="border-t border-[hsl(var(--border))]">
          <div className="mx-auto max-w-[1000px] px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light mb-10 text-center">{L("Формати роботи", "Форматы работы")}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3">{L(`Психотерапевтичні сесії`, `Психотерапевтические сессии`)}</h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{L(`Глибока робота зі станом через підхід psy.therapy і клінічний гіпноз.`, `Глубокая работа с состоянием через подход psy.therapy и клинический гипноз.`)}</p>
              </div>
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3">{L(`Індивідуальне навчання`, `Индивидуальное обучение`)}</h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{L(`Навчання роботі з психікою, станами та принципам гіпнотерапії.`, `Обучение работе с психикой, состояниями и принципам гипнотерапии.`)}</p>
              </div>
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3">{L(`Курси та навчальні матеріали`, `Курсы и обучающие материалы`)}</h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{L(`Практичні знання про психіку, психосоматику й роботу зі станом.`, `Практические знания о психике, психосоматике и работе с состоянием.`)}</p>
              </div>
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3">{L(`Медитації та практики`, `Медитации и практики`)}</h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{L(`Авторські техніки для самостійної роботи та стабілізації стану.`, `Авторские техники для самостоятельной работы и стабилизации состояния.`)}</p>
              </div>
              <div className="border border-[hsl(var(--border))] p-7">
                <h3 className="font-display text-lg font-light mb-3">{L(`Психотерапевтичні групи`, `Психотерапевтические группы`)}</h3>
                <p className="text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{L(`Онлайн або кабінет в Одесі. Групова робота зі станами та підтримка в процесі змін.`, `Онлайн или кабинет в Одессе. Групповая работа с состояниями и поддержка в процессе изменений.`)}</p>
              </div>
            </div>
            <div className="mt-14 text-center">
              <Link to="/#contact" className="inline-block border border-[hsl(var(--foreground))] px-10 py-4 text-[10px] tracking-[0.25em] hover:bg-[hsl(var(--foreground))] hover:text-white transition-colors">{L("ЗАПИСАТИСЯ НА КОНСУЛЬТАЦІЮ →", "ЗАПИСАТЬСЯ НА КОНСУЛЬТАЦИЮ →")}</Link>
            </div>
          </div>
        </section>

        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} {L("Тетяна Виходцева", "Татьяна Выходцева")} · PSYcenter
        </footer>
      </div>
    </>
  );
}

export default AboutPage;
