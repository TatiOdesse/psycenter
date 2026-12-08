import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

function MentalPanaceaPage() {
  const [lang, setLang] = React.useState(() => {
    try { return localStorage.getItem("psy_lang") || "ua"; } catch (e) { return "ua"; }
  });
  const L = (ua, ru) => (lang === "ru" ? ru : ua);
  const toggle = () => {
    const next = lang === "ua" ? "ru" : "ua";
    setLang(next);
    try { localStorage.setItem("psy_lang", next); } catch (e) {}
  };
  const recog = [
    ["Знаєш, як правильно, але реагуєш за звичкою.", "Знаешь, как правильно, но реагируешь по привычке."],
    ["Живеш наче в замкненому колі: змінюються лише імена й місця, а суть ситуації залишається та сама.", "Живёшь как в замкнутом круге: меняются только имена и места, а суть ситуации остаётся той же."],
    ["Триматися через силу більше не виходить. Хочеться розібратися в собі по-справжньому, а не просто терпіти.", "Держаться через силу больше не получается. Хочется разобраться в себе по-настоящему, а не просто терпеть."]
  ];
  const circles = [
    ["Безпека", "Безопасность"],
    ["Емоція", "Эмоция"],
    ["Бібліотека досвіду", "Библиотека опыта"],
    ["Сенс", "Смысл"],
    ["Стан", "Состояние"],
    ["Реакція", "Реакция"]
  ];
  const steps = [
    ["Пробудження", "Пробуждение", "Модель MBS: як влаштоване твоє сприйняття.", "Модель MBS: как устроено твоё восприятие."],
    ["Усвідомленість", "Осознанность", "Емоційний інтелект.", "Эмоциональный интеллект."],
    ["Розуміння", "Понимание", "Наукова психосоматика та родові сценарії.", "Научная психосоматика и родовые сценарии."],
    ["Глибина", "Глубина", "Основи гіпнозу, самогіпноз і робота з несвідомим.", "Основы гипноза, самогипноз и работа с бессознательным."],
    ["Інтеграція", "Интеграция", "Робота з переконаннями та практики на щодень.", "Работа с убеждениями и практики на каждый день."]
  ];
  return (
    <>
      <Helmet>
        <title>{L("Ментальна Панацея | Тетяна Виходцева, PSYcenter", "Ментальная Панацея | Татьяна Выходцева, PSYcenter")}</title>
        <meta name="description" content="Ментальна Панацея: шлях до власної цілісності. Авторська модель світосприйняття MBS, пʼять ступенів, доступ на рік." />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <div className="border-b border-[hsl(var(--border))] bg-white py-2 text-center text-[9px] tracking-[0.3em] text-[hsl(var(--muted-foreground))]">
          {L("PSYCENTER · ПСИХОЛОГІЯ · ПСИХОТЕРАПІЯ · ОСВІТА", "PSYCENTER · ПСИХОЛОГИЯ · ПСИХОТЕРАПИЯ · ОБРАЗОВАНИЕ")}
        </div>
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <div className="flex items-center gap-6">
              <button type="button" onClick={toggle} className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">{L("RU", "UA")}</button>
              <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">{L("← НА ГОЛОВНУ", "← НА ГЛАВНУЮ")}</Link>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-[820px] px-6 pt-20 pb-16 lg:pt-28 text-center">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-7">MENTAL PANACEA</p>
          <h1 className="font-display text-[clamp(2.3rem,5.5vw,3.4rem)] font-light leading-[1.15] mb-5">{L("Ментальна Панацея", "Ментальная Панацея")}</h1>
          <p className="font-display text-[clamp(1.1rem,2.4vw,1.5rem)] font-light text-[hsl(var(--muted-foreground))] mb-10">{L("Шлях до власної цілісності", "Путь к собственной целостности")}</p>
          <p className="text-[16px] leading-[1.9] text-[hsl(var(--muted-foreground))] max-w-[640px] mx-auto">{L("Можливо, твоя історія почалася з того, що в тілі зʼявився симптом. А можливо, з важкого стану чи ситуацій, які повторювалися знову і знову. А можливо, усе одразу. У цьому курсі ти маєш можливість побачити першопричини того, що відбувається з тобою, і те, як усе взаємоповʼязано.", "Возможно, твоя история началась с того, что в теле появился симптом. А может быть, с тяжёлого состояния или ситуаций, которые повторялись снова и снова. А может быть, всё сразу. В этом курсе у тебя есть возможность увидеть первопричины происходящего с тобой и то, как всё взаимосвязано.")}</p>
        </section>

        <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
          <div className="mx-auto max-w-[720px] px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(1.6rem,3.5vw,2.1rem)] font-light text-center mb-10">{L("Впізнаєш себе?", "Узнаёшь себя?")}</h2>
            <ul className="space-y-6">
              {recog.map((r, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full bg-[hsl(var(--accent))]"></span>
                  <span className="text-[16px] leading-[1.85]">{L(r[0], r[1])}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-[780px] px-6 py-16 lg:py-24">
          <h2 className="font-display text-[clamp(1.5rem,3.2vw,2rem)] font-light leading-[1.35] mb-8">{L("В основі курсу моя авторська модель світосприйняття MBS (MindBodySense)", "В основе курса моя авторская модель мировосприятия MBS (MindBodySense)")}</h2>
          <div className="space-y-6 text-[16px] leading-[1.95] text-[hsl(var(--muted-foreground))]">
            <p>{L("Як подія проходить крізь людину, її психіку й тіло, крізь людину як цілісну систему. Я покажу тобі умовні кола сприйняття: безпека, емоція, бібліотека досвіду, сенс, стан, реакція. І чому ти реагуєш саме так.", "Как событие проходит через человека, его психику и тело, через человека как целостную систему. Я покажу тебе условные круги восприятия: безопасность, эмоция, библиотека опыта, смысл, состояние, реакция. И почему ты реагируешь именно так.")}</p>
            <p>{L("Ти навчишся простежувати це на собі й розуміти, чому все відбувається саме так. А коли зрозумієш, зʼявиться вибір: що змінити, а що залишити як є. Змінювати все одразу, поступово чи поки нічого, вирішуєш ти. У темпі, який комфортний для твоєї психіки. Іноді самого розуміння вже достатньо.", "Ты научишься прослеживать это на себе и понимать, почему всё происходит именно так. А когда поймёшь, появится выбор: что изменить, а что оставить как есть. Менять всё сразу, постепенно или пока ничего, решаешь ты. В том темпе, который комфортен для твоей психики. Иногда одного понимания уже достаточно.")}</p>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {circles.map((c, i) => (
              <span key={i} className="border border-[hsl(var(--border))] px-5 py-2 text-[11px] tracking-[0.15em] text-[hsl(var(--muted-foreground))]">{L(c[0], c[1])}</span>
            ))}
          </div>
        </section>

        <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
          <div className="mx-auto max-w-[820px] px-6 py-16 lg:py-24">
            <h2 className="font-display text-[clamp(1.7rem,3.6vw,2.3rem)] font-light text-center mb-14">{L("Пʼять ступенів", "Пять ступеней")}</h2>
            <div className="space-y-0">
              {steps.map((s, i) => (
                <div key={i} className="flex gap-6 md:gap-10 items-baseline border-t border-[hsl(var(--border))] py-7">
                  <span className="font-display text-[1.6rem] font-light text-[hsl(var(--muted-foreground))] w-[42px] shrink-0">{"0" + (i + 1)}</span>
                  <div>
                    <h3 className="font-display text-[1.25rem] font-light mb-2">{L(s[0], s[1])}</h3>
                    <p className="text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]">{L(s[2], s[3])}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[900px] px-6 py-16 lg:py-24">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="font-display text-[1.5rem] font-light mb-7">{L("Кому підійде", "Кому подойдёт")}</h2>
              <ul className="space-y-4 text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]">
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Тим, хто хоче зрозуміти причини своїх реакцій, станів і симптомів, а не просто прибрати їх.`, `Тем, кто хочет понять причины своих реакций, состояний и симптомов, а не просто убрать их.`)}</span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Тим, хто вже пробував різні підходи, але так і не вдалося вийти із замкненого кола.`, `Тем, кто уже пробовал разные подходы, но так и не удалось выйти из замкнутого круга.`)}</span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Тим, кому цікаво, як насправді повʼязані тіло, емоції та несвідоме.`, `Тем, кому интересно, как на самом деле связаны тело, эмоции и бессознательное.`)}</span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Тим, у кого є бажання приділяти собі час, увагу і пробувати нове.`, `Тем, у кого есть желание уделять себе время, внимание и пробовать новое.`)}</span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Психологічна освіта і спеціальна підготовка для курсу не потрібні.`, `Психологическое образование и специальная подготовка для курса не нужны.`)}</span></li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[1.5rem] font-light mb-7">{L("Кому не підійде", "Кому не подойдёт")}</h2>
              <ul className="space-y-4 text-[15px] leading-[1.8] text-[hsl(var(--muted-foreground))]">
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Якщо потрібна термінова допомога в гострій кризі. У цьому разі важливо спершу звернутися особисто до лікаря або психолога.`, `Если нужна срочная помощь в остром кризисе. В этом случае важно сначала обратиться лично к врачу или психологу.`)}</span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Якщо потрібна «чарівна пігулка» (без власної участі).`, `Если нужна «волшебная таблетка» (без собственного участия).`)}</span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Якщо хочеться, щоб хтось вирішив за тебе. Курс дає розуміння, а рішення залишаються твоїми.`, `Если хочется, чтобы кто-то решил за тебя. Курс даёт понимание, а решения остаются твоими.`)}</span></li>
                <li className="flex gap-3"><span className="text-[hsl(var(--muted-foreground))]">·</span><span>{L(`Якщо курс розглядається як заміна особистій психотерапії або призначеному лікуванню.`, `Если курс рассматривается как замена личной психотерапии или назначенного лечения.`)}</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[780px] px-6 py-16 lg:py-24 text-center">
          <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-8">{L("ФОРМАТ", "ФОРМАТ")}</p>
          <p className="font-display text-[clamp(1.2rem,2.6vw,1.6rem)] font-light leading-[1.6] mb-8">{L("Відеолекції до 20 хвилин, гіпнотичні транси в аудіо, слайди у PDF, практики в різних форматах і твій особистий щоденник курсу.", "Видеолекции до 20 минут, гипнотические трансы в аудио, слайды в PDF, практики в разных форматах и твой личный дневник курса.")}</p>
          <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))] max-w-[620px] mx-auto">{L("Рекомендований час проходження: від 3 до 6 місяців. Доступ відкрито на 1 рік, цього вистачить, щоб пройти курс у своєму темпі і за бажання повернутися до нього ще раз.", "Рекомендуемое время прохождения: от 3 до 6 месяцев. Доступ открыт на 1 год, этого хватит, чтобы пройти курс в своём темпе и при желании вернуться к нему ещё раз.")}</p>
        </section>

        <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--secondary))]">
          <div className="mx-auto max-w-[720px] px-6 py-16 lg:py-20 text-center">
            <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-8">{L("ПРО АВТОРА", "ОБ АВТОРЕ")}</p>
            <p className="font-display text-[1.4rem] font-light mb-6">{L("Тетяна Виходцева", "Татьяна Выходцева")}</p>
            <div className="space-y-4 text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">
              <p>{L("Клінічний психолог і гіпнотерапевт. 12 років практики, сотні клієнтів.", "Клинический психолог и гипнотерапевт. 12 лет практики, сотни клиентов.")}</p>
              <p>{L("Засновник інформаційного центру психологічної підтримки PSYcenter.", "Основатель информационного центра психологической поддержки PSYcenter.")}</p>
              <p>{L("Автор моделі світосприйняття MBS.", "Автор модели мировосприятия MBS.")}</p>
            </div>
            <Link to="/about" className="mt-8 inline-block text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] underline underline-offset-4 hover:text-[hsl(var(--foreground))] transition-colors">{L("ДОКЛАДНІШЕ ПРО МЕНЕ", "ПОДРОБНЕЕ ОБО МНЕ")}</Link>
          </div>
        </section>

        <section className="mx-auto max-w-[760px] px-6 py-20 lg:py-28 text-center">
          <p className="text-[10px] tracking-[0.3em] text-[hsl(var(--muted-foreground))] mb-8">{L("ВАРТІСТЬ", "СТОИМОСТЬ")}</p>
          <p className="font-display text-[clamp(3rem,8vw,4.5rem)] font-light leading-none mb-10">750 €</p>
          <p className="font-display text-[clamp(1.1rem,2.4vw,1.4rem)] font-light leading-[1.6] mb-10 max-w-[560px] mx-auto">{L("Курс у фінальній підготовці. Залиш заявку, і ми повідомимо тобі про старт у числі перших.", "Курс в финальной подготовке. Оставь заявку, и мы сообщим тебе о старте в числе первых.")}</p>
          <a href="https://t.me/PSY_Center" target="_blank" rel="noopener noreferrer" className="inline-block bg-[hsl(var(--foreground))] px-12 py-4 text-[11px] tracking-[0.25em] text-white hover:opacity-85 transition-opacity">{L("ЗАЛИШИТИ ЗАЯВКУ", "ОСТАВИТЬ ЗАЯВКУ")}</a>
          <p className="mt-12 text-[12px] leading-[1.9] text-[hsl(var(--muted-foreground))] max-w-[620px] mx-auto">{L("Курс має інформаційно-освітній характер і не є медичною рекомендацією чи заміною лікування. Бережи своє психічне здоровʼя. Вибір і відповідальність за рішення залишаються за тобою.", "Курс носит информационно-образовательный характер и не является медицинской рекомендацией или заменой лечения. Береги своё психическое здоровье. Выбор и ответственность за решения остаются за тобой.")}</p>
          <p className="mt-6 text-[11px] text-[hsl(var(--muted-foreground))]">
            <Link to="/oferta" className="underline underline-offset-4 hover:text-[hsl(var(--foreground))] transition-colors">{L("Публічна оферта", "Публичная оферта")}</Link>
            <span className="mx-3">·</span>
            <Link to="/privacy" className="underline underline-offset-4 hover:text-[hsl(var(--foreground))] transition-colors">{L("Політика конфіденційності", "Политика конфиденциальности")}</Link>
          </p>
        </section>

        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          {L("© 2026 Тетяна Виходцева · PSYcenter", "© 2026 Татьяна Выходцева · PSYcenter")}
        </footer>
      </div>
    </>
  );
}

export default MentalPanaceaPage;
