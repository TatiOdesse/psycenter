import React from 'react';
import { Route, Routes, BrowserRouter as Router, Link } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import LandingPage from '@/pages/LandingPage';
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



const PK_CATS = [
  { id: 'jinoche', label: 'Жіноче здоровʼя' },
  { id: 'shkt', label: 'ШКТ' },
  { id: 'shkira', label: 'Шкіра, волосся, нігті' },
  { id: 'spyna', label: 'Спина та суглоби' },
  { id: 'golova', label: 'Голова, горло, чуття' },
  { id: 'stany', label: 'Стани організму' },
];

const PK_PRICE = '490 грн';
const PK_PRICE_EUR = '≈ €9';
const PK_BUY = 'https://t.me/PSYcenterinfoBOT';

const PRAKTYKUMY = [
  { id: 1,  cat: 'jinoche', title: 'ПМС і болісні менструації', desc: 'Емоційний і життєвий контекст циклічних станів.', status: 'ready' },
  { id: 2,  cat: 'jinoche', title: 'Порушення циклу', desc: 'Що відбувалося в житті, коли цикл змінився.', status: 'soon' },
  { id: 3,  cat: 'jinoche', title: 'Повторювані інтимні симптоми', desc: 'Контекст появи та повернення симптомів.', status: 'soon' },
  { id: 4,  cat: 'jinoche', title: 'Напруга та болісні відчуття в грудях', desc: 'Тілесні реакції у звʼязку з життєвими подіями.', status: 'soon' },
  { id: 5,  cat: 'shkt', title: 'Шлунок, нудота, печія, рефлюкс', desc: 'Реакції шлунка у контексті напруги і подій.', status: 'soon' },
  { id: 6,  cat: 'shkt', title: 'Синдром подразненого кишківника і здуття', desc: 'Кишківник як індикатор стану і навантаження.', status: 'soon' },
  { id: 7,  cat: 'shkt', title: 'Закрепи', desc: 'Що в житті «не рухається» разом із тілом.', status: 'soon' },
  { id: 8,  cat: 'shkt', title: 'Діарея та термінові кишкові реакції', desc: 'Раптові реакції тіла та їхній контекст.', status: 'soon' },
  { id: 9,  cat: 'shkt', title: 'Печінка та жовчний міхур', desc: 'Напруга, роздратування і життєвий контекст.', status: 'soon' },
  { id: 10, cat: 'shkira', title: 'Акне та повторювані висипання', desc: 'Шкіра як межа між собою і світом.', status: 'soon' },
  { id: 11, cat: 'shkira', title: 'Дерматит, екзема, псоріаз', desc: 'Контекст появи та загострень.', status: 'soon' },
  { id: 12, cat: 'shkira', title: 'Свербіж, кропивʼянка, шкірні реакції', desc: 'Гострі реакції шкіри та їхні тригери.', status: 'soon' },
  { id: 13, cat: 'shkira', title: 'Випадіння волосся', desc: 'Період, у якому все почалося.', status: 'soon' },
  { id: 14, cat: 'shkira', title: 'Нігті та повторювані грибкові прояви', desc: 'Стійкі прояви і життєвий контекст.', status: 'soon' },
  { id: 15, cat: 'spyna', title: 'Шия і плечі', desc: 'Що ви несете на собі — буквально і образно.', status: 'soon' },
  { id: 16, cat: 'spyna', title: 'Грудний відділ спини', desc: 'Напруга у грудному відділі та її контекст.', status: 'soon' },
  { id: 17, cat: 'spyna', title: 'Поперек, крижі, куприк', desc: 'Опора, стійкість і відчуття підтримки.', status: 'soon' },
  { id: 18, cat: 'spyna', title: 'Кульшові суглоби', desc: 'Рух уперед і те, що його стримує.', status: 'soon' },
  { id: 19, cat: 'spyna', title: 'Коліна', desc: 'Гнучкість, поступки і напрямок руху.', status: 'soon' },
  { id: 20, cat: 'spyna', title: 'Стопи і пʼяти', desc: 'Ґрунт під ногами та відчуття напрямку.', status: 'soon' },
  { id: 21, cat: 'spyna', title: 'Повторюваний біль і напруга в суглобах', desc: 'Стійкі тілесні патерни.', status: 'soon' },
  { id: 22, cat: 'spyna', title: 'Щелепа, мʼязова напруга і бруксизм', desc: 'Те, що не було сказано вголос.', status: 'soon' },
  { id: 23, cat: 'golova', title: 'Головний біль і мігрень', desc: 'Спостереження тригерів, контексту та стану.', status: 'soon' },
  { id: 24, cat: 'golova', title: 'Горло і голос', desc: 'Що складно сказати і кому.', status: 'soon' },
  { id: 25, cat: 'golova', title: 'Повторюваний нежить і закладеність носа', desc: 'Контекст, у якому «важко дихати».', status: 'soon' },
  { id: 26, cat: 'golova', title: 'Шум у вухах', desc: 'Те, що не хочеться чути.', status: 'soon' },
  { id: 27, cat: 'golova', title: 'Запаморочення', desc: 'Втрата опори і орієнтирів.', status: 'soon' },
  { id: 28, cat: 'stany', title: 'Безсоння', desc: 'Що не дає завершити день.', status: 'soon' },
  { id: 29, cat: 'stany', title: 'Тривога, панічні реакції та відчуття в тілі', desc: 'Як тривога живе в тілі.', status: 'soon' },
  { id: 30, cat: 'stany', title: 'Хронічна напруга, втома і вигорання', desc: 'Ресурс, межі та відновлення.', status: 'soon' },
];

const PK_STRUCTURE = [
  'Загальне вступне відео — 5–7 хвилин',
  'Пояснення конкретної теми',
  'Звʼязок симптому з життєвим контекстом',
  'Методичка і питання щодо власної історії',
  'Підготовка до практичної роботи',
  'Тематичний гіпнотичний транс',
  'Інтеграція отриманого досвіду',
  'Рекомендація подальшого маршруту',
  'Запрошення у програму «Ментальна панацея»',
];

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



const TRANSY = [
  { t: 'Транс на зниження тривоги', d: 'Коли всередині не вимикається напруга і думки крутяться по колу.', s: 'soon' },
  { t: 'Транс на сон', d: 'Для вечора, коли тіло втомлене, а голова не дає заснути.', s: 'soon' },
  { t: 'Транс на відновлення ресурсу', d: 'Коли сил немає ні на що, і це триває довго.', s: 'soon' },
  { t: 'Транс на роботу з тілесним симптомом', d: 'Увага переходить від аналізу до спостереження тіла.', s: 'soon' },
];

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

function OfertaPage() {
  return (
    <>
      <Helmet>
        <title>Публічна оферта — PSYcenter</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">← НА ГОЛОВНУ</Link>
          </div>
        </header>
        <article className="mx-auto max-w-[760px] px-6 py-16 lg:py-20">
          <h1 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-light mb-3">Договір публічної оферти</h1>
          <p className="text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] mb-12">ПРО НАДАННЯ ІНФОРМАЦІЙНО-КОНСУЛЬТАЦІЙНИХ ПОСЛУГ</p>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">1. Загальні положення</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Цей документ є публічною офертою (далі — Договір) фізичної особи-підприємця Абрамової Тетяни Станіславівни (далі — Виконавець), яка здійснює діяльність під комерційним позначенням PSYcenter та професійним псевдонімом Тетяна Виходцева.</p>
              <p>Відповідно до статті 633 Цивільного кодексу України цей Договір є публічним. Він адресований невизначеному колу осіб і містить істотні умови надання послуг. Акцептом (прийняттям) оферти є оплата обраної послуги. З моменту оплати Договір вважається укладеним, а Замовник — таким, що ознайомився з його умовами та погодився з ними.</p>
              <p>Якщо ви не погоджуєтеся з умовами Договору — не здійснюйте оплату.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">2. Предмет Договору</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Виконавець надає Замовнику інформаційно-консультаційні послуги у сфері практичної психології дистанційно (онлайн) або очно, а саме: індивідуальні консультації; доступ до онлайн-практикумів, курсів та навчальних матеріалів; доступ до аудіопрактик; участь у групових заняттях.</p>
              <p>Послуги не є медичною допомогою, не замінюють консультацію лікаря, діагностику чи призначене лікування і не передбачають постановки медичного діагнозу або призначення медикаментів.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">3. Вартість і порядок оплати</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Вартість послуг зазначена на відповідних сторінках Сайту. Оплата здійснюється у повному обсязі до початку надання послуги через платіжні сервіси, доступні на Сайті.</p>
              <p>Консультації проводяться виключно за попереднім узгодженням дати й часу з Виконавцем. Оплата без узгодженого часу не гарантує запис.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">4. Порядок надання послуг</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Доступ до онлайн-практикумів і курсів надається протягом 24 годин після підтвердження оплати, на строк 60 календарних днів, якщо інше не зазначено в описі послуги.</p>
              <p>Індивідуальна консультація проводиться у попередньо узгоджені дату й час тривалістю, зазначеною в описі послуги.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">5. Перенесення та скасування консультації</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Попередження про перенесення за 24 години і більше до початку сесії — перенесення здійснюється безкоштовно.</p>
              <p>Повторне перенесення поспіль, заявлене менш ніж за 12 годин до початку сесії, — утримується 50% вартості сесії.</p>
              <p>Неявка Замовника без попередження — послуга вважається наданою в повному обсязі, кошти не повертаються.</p>
              <p>Форс-мажорні обставини (хвороба, надзвичайні ситуації, повітряна тривога, відключення електроенергії чи зв’язку) розглядаються індивідуально. Виконавець має право перенести сесію без утримання коштів.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">6. Повернення коштів</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Кошти за онлайн-практикуми, курси та аудіопрактики повертаються у повному обсязі, якщо Замовник звернувся до моменту відкриття доступу до матеріалів.</p>
              <p>Після надання доступу послуга вважається наданою, оскільки Замовник отримав можливість ознайомитися з матеріалами в повному обсязі. Повернення коштів у цьому разі не здійснюється.</p>
              <p>Якщо Виконавець з технічних причин не зміг надати доступ — кошти повертаються в повному обсязі протягом 10 банківських днів.</p>
              <p>Запит на повернення надсилається на електронну адресу, зазначену в розділі 14.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">7. Права та обов’язки Сторін</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Виконавець зобов’язується надати послуги якісно та в узгоджені строки, зберігати конфіденційність отриманої інформації.</p>
              <p>Замовник зобов’язується надати достовірну інформацію, необхідну для надання послуги, та дотримуватися узгоджених домовленостей.</p>
              <p>Виконавець має право відмовити в наданні послуг, якщо стан або запит Замовника виходить за межі компетенції Виконавця, з поверненням сплачених коштів.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">8. Конфіденційність</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Уся інформація, отримана під час консультацій, є конфіденційною і не розголошується третім особам.</p>
              <p>Винятки встановлені законодавством України: наявність безпосередньої загрози життю та здоров’ю Замовника або третіх осіб, а також офіційний запит правоохоронних органів чи суду.</p>
              <p>Аудіо- або відеозапис сесій здійснюється лише за попередньою згодою обох Сторін.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">9. Інтелектуальна власність</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Усі матеріали (відео, аудіо, текстові, графічні), що надаються в межах послуг, є об’єктами авторського права Виконавця.</p>
              <p>Замовнику надається право використовувати матеріали виключно для особистого некомерційного використання.</p>
              <p>Забороняється копіювання, запис, відтворення, публікація, передача третім особам та будь-яке комерційне використання матеріалів без письмової згоди Виконавця.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">10. Обмеження відповідальності</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Результат послуг залежить від залученості Замовника, його індивідуальних особливостей і життєвих обставин, тому Виконавець не гарантує конкретного результату.</p>
              <p>Виконавець не несе відповідальності за неможливість надання послуги з причин, що не залежать від нього: відсутність інтернет-зв’язку в Замовника, збої платіжних систем, обставини непереборної сили.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">11. Форс-мажор</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Сторони звільняються від відповідальності за часткове або повне невиконання зобов’язань, якщо воно спричинене обставинами непереборної сили: воєнними діями, надзвичайним або воєнним станом, стихійним лихом, аварією, масштабним відключенням електроенергії чи зв’язку, рішеннями органів влади.</p>
              <p>Сторона, для якої настали такі обставини, повідомляє про це іншу Сторону у найкоротший можливий строк.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">12. Вирішення спорів</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Усі спори вирішуються шляхом переговорів. У разі недосягнення згоди спір вирішується відповідно до чинного законодавства України.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">13. Строк дії та зміни умов</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Договір набирає чинності з моменту акцепту та діє до повного виконання зобов’язань Сторонами.</p>
              <p>Виконавець має право вносити зміни до цього Договору. Нова редакція набирає чинності з моменту її оприлюднення на Сайті. До вже оплачених послуг застосовується редакція, чинна на момент оплати.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">14. Реквізити Виконавця</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Фізична особа-підприємець Абрамова Тетяна Станіславівна</p>
              <p>РНОКПП: 3056403444</p>
              <p>Адреса: Україна, м. Одеса. Повна адреса реєстрації надається на запит.</p>
              <p>Електронна пошта: psycenter.od@gmail.com</p>
              <p>Телефон: +380 93 933 46 62</p>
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

function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>Політика конфіденційності — PSYcenter</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="min-h-screen bg-white text-[hsl(var(--foreground))]">
        <header className="sticky top-0 z-50 border-b border-[hsl(var(--border))] bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
            <Link to="/" className="font-script text-2xl">PSYcenter</Link>
            <Link to="/" className="text-[10px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">← НА ГОЛОВНУ</Link>
          </div>
        </header>
        <article className="mx-auto max-w-[760px] px-6 py-16 lg:py-20">
          <h1 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-light mb-3">Політика конфіденційності</h1>
          <p className="text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] mb-12">ОБРОБКА ТА ЗАХИСТ ПЕРСОНАЛЬНИХ ДАНИХ</p>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">1. Володілець персональних даних</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Володільцем персональних даних є фізична особа-підприємець Абрамова Тетяна Станіславівна (комерційне позначення PSYcenter), яка визначає мету та способи обробки даних.</p>
              <p>Обробка здійснюється відповідно до Закону України «Про захист персональних даних» № 2297-VI, Закону України «Про електронну комерцію» та принципів Загального регламенту про захист даних ЄС (GDPR).</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">2. Які дані ми збираємо</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Контактні дані, які ви надаєте добровільно: ім’я, адреса електронної пошти, номер телефону, нікнейм у месенджері.</p>
              <p>Дані про оплату: факт, сума й дата платежу. Реквізити платіжних карток ми не отримуємо і не зберігаємо — їх обробляє платіжний сервіс.</p>
              <p>Інформація, яку ви повідомляєте під час консультації або в листуванні.</p>
              <p>Технічні дані: IP-адреса, тип пристрою та браузера, статистика відвідувань сторінок.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">3. Мета обробки</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Надання послуг, запис на консультації та надання доступу до матеріалів.</p>
              <p>Зв’язок із вами щодо вашого звернення, запису чи оплати.</p>
              <p>Виконання вимог податкового законодавства щодо обліку доходів.</p>
              <p>Інформування про нові послуги та матеріали — виключно за вашої окремої згоди, від якої можна відмовитися в будь-який момент.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">4. Правові підстави обробки</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Ваша згода, наданa шляхом добровільного надання даних у формі на Сайті або в месенджері.</p>
              <p>Необхідність виконання договору, стороною якого ви є (публічна оферта).</p>
              <p>Виконання обов’язків, покладених на Володільця законом.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">5. Передача третім особам</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Ми не продаємо та не передаємо ваші дані третім особам для маркетингових цілей.</p>
              <p>Дані можуть оброблятися сервісами, які забезпечують роботу Сайту та послуг: хостинг-провайдером, платіжними сервісами, платформою для розсилок і видачі доступу до матеріалів, месенджерами, сервісами веб-аналітики. Кожен із них обробляє дані у межах власної політики конфіденційності.</p>
              <p>Дані можуть бути розкриті на вимогу суду або правоохоронних органів у передбачених законом випадках.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">6. Конфіденційність консультацій</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Зміст консультацій є професійною таємницею та не розголошується.</p>
              <p>Записи сесій не ведуться без вашої попередньої згоди.</p>
              <p>Відгуки публікуються знеособлено — без імен та будь-яких даних, що дозволяють вас ідентифікувати.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">7. Строки зберігання</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Контактні дані зберігаються протягом строку надання послуг і 3 роки після останньої взаємодії.</p>
              <p>Документи, пов’язані з оплатами, зберігаються протягом строку, встановленого податковим законодавством.</p>
              <p>Після закінчення строку дані видаляються або знеособлюються.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">8. Ваші права</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Ви маєте право знати про джерела збирання та мету обробки ваших даних, отримати доступ до них, вимагати їх виправлення або видалення, відкликати згоду на обробку, а також звернутися зі скаргою до Уповноваженого Верховної Ради України з прав людини.</p>
              <p>Для реалізації прав надішліть запит на електронну адресу, зазначену в розділі 11. Відповідь надається протягом 30 календарних днів.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">9. Файли cookie</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Сайт використовує файли cookie, необхідні для його коректної роботи та збору знеособленої статистики відвідувань.</p>
              <p>Ви можете вимкнути cookie в налаштуваннях браузера — при цьому окремі функції Сайту можуть працювати некоректно.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">10. Захист даних</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Ми застосовуємо організаційні та технічні заходи для захисту даних від несанкціонованого доступу, втрати чи розголошення. Передача даних Сайтом здійснюється захищеним з’єднанням (HTTPS).</p>
              <p>Жодна система передачі даних не може гарантувати абсолютну безпеку, тому ми не можемо гарантувати безумовну захищеність інформації, переданої через інтернет.</p>
            </div>
          </section>
          <section className="mb-10">
            <h2 className="font-display text-lg mb-4">11. Контакти</h2>
            <div className="space-y-3 text-[14px] leading-[1.75] text-[hsl(var(--muted-foreground))]">
              <p>Фізична особа-підприємець Абрамова Тетяна Станіславівна</p>
              <p>Електронна пошта: psycenter.od@gmail.com</p>
              <p>Телефон: +380 93 933 46 62</p>
              <p>Telegram: @PSY_Center</p>
              <p>Ця Політика може оновлюватися. Чинна редакція завжди доступна на цій сторінці.</p>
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

function ArticleWhoPage() {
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
        <title>{L("Хто ти? | PSYcenter", "Кто ты? | PSYcenter")}</title>
        <meta name="description" content="Про те, як ми приміряємо чужі судження і де насправді ховається відповідь. Текст Тетяни Виходцевої." />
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

        <article className="mx-auto max-w-[680px] px-6 py-20 lg:py-24">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-6 text-center">{L("ОСОБИСТЕ", "ЛИЧНОЕ")}</p>
          <h1 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] font-light leading-[1.15] text-center mb-14">{L("Хто ти?", "Кто ты?")}</h1>
          <div className="space-y-6">
            <p className="font-display text-[1.15rem] text-center text-[hsl(var(--foreground))] my-10">{L(`Якщо вчасно ти не розпізнаєш, ХТО ТИ, — тобі обов’язково розкажуть.`, `Если вовремя ты не распознаешь, КТО ТЫ, — тебе обязательно расскажут.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Розкаже суспільство і батьки, яким теж колись розказало суспільство. Розкажуть друзі та знайомі, розкажуть родичі, начальники й підлеглі, випадкові люди в барі чи із сусіднього крісла в літаку, бабуся із собачкою на вулиці або об’єкт обожнювання в інтимній обстановці — не важливо. Говоритимуть і вказуватимуть усі: і ті, кого питали, і ще більше ті, кого ніхто не питав.`, `Расскажет общество и родители, которым тоже когда-то рассказало общество. Расскажут друзья и знакомые, расскажут родственники, начальники и подчинённые, случайные люди в баре или с соседнего кресла в самолёте, бабушка с собачкой на улице или объект обожания в интимной обстановке — не важно. Будут говорить и указывать все: и кого спрашивали, и больше те, кого нет.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`І щоразу ти думатимеш: а може, я справді такий? Може, вони мають рацію? І приміряєш на себе, як одяг, чужі судження, дивлячись у криве дзеркало соціуму і бачачи двічі викривленого себе — якому не просто тисне це все і не за розміром, а просто воно чуже. Не твоє.`, `И каждый раз ты будешь думать: а может, я правда такой? Может, они правы? И будешь примерять на себя, как одежду, чужие суждения, смотрясь в кривое зеркало социума, видя дважды искажённого себя — которому не просто давит это всё и не по размеру, а просто оно чужое. Не твоё.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`І добре, якщо тут виникне питання: а може, це не я? Може, я не такий? І можуть початися пошуки. Різні пошуки: духовних учителів, гуру, тренерів, просвітлених, досвідчених і умудрених буттям — та будь-яких. І всі вони махатимуть просвітленими головами й розчулено казатимуть: «Та ні, звісно, ти не такий! Ти ооось такий! Такий самий, як МИ, просвітлюйся — і буде тобі щастя!»`, `И хорошо, если тут возникнет вопрос: а может, это не я? А может, я не такой? И могут начаться поиски. Разные поиски: духовных учителей, гуру, тренеров, просветлённых, опытных и умудрённых бытием — да любых. И все они будут махать просветлёнными головами и с умилением говорить: «Да нет конечно, ты не такой! Ты воооот такой! Такой же, как МЫ, просветляйся — и будет тебе счастье!»`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`І тепер ти весь такий у білому, просвітлений, дивишся в криве дзеркало просвітленого соціуму.`, `И теперь ты весь такой в белом, просветлённый, смотришь в кривое зеркало просветлённого социума.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`А питання залишилося те саме. І відчуття внутрішнього пошуку не зменшилося.`, `А вопрос остался тот же. И чувство внутреннего поиска не уменьшилось.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Можна ще, звісно, зайти до ворожок, екстрасенсів, з’їздити до шаманів і бахнути з ними аяуаски, закуривши це все люлькою миру. Та багато чого можна спробувати, і все це круто, і все це досвід, і проживання.`, `Можно ещё, конечно, зайти к гадалкам, экстрасенсам, съездить к шаманам и бахнуть с ними аяуаски, закурив это всё трубкой мира. Да много чего можно попробовать, и всё это круто, и всё это опыт, и проживание.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Але до чого я це пишу: відповідь на те найважливіше питання, яке штовхає в путь, — вона не десь у горах, морях чи підземеллях. І немає такого відуна, який на неї відповість. Вона була, є і залишається всередині. Усередині кожного з нас. І в кожного ця відповідь своя.`, `Но к чему я это пишу: ответ на тот самый важный вопрос, который толкает в путь, — он не где-то в горах, морях и подземельях. И нет такого ведуна, который на него ответит. Он был, есть и остаётся внутри. Внутри каждого из нас. И у каждого этот ответ свой.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Унікальна, індивідуальна, а найважливіше — істинна. Істинна саме для себе.`, `Уникальный, индивидуальный, а самое важное — истинный. Истинный именно для себя.`)}</p>
            <p className="font-display text-[1.15rem] text-center text-[hsl(var(--foreground))] my-10">{L(`І вибір, ким бути в цьому світі, залишається за тобою. То ХТО ТИ?`, `И выбор, кем быть в этом мире, остаётся за тобой. Так КТО ТЫ?`)}</p>
          </div>
          <div className="mt-16 border-t border-[hsl(var(--border))] pt-8 text-center">
            <p className="text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] mb-7">{L("ТЕТЯНА ВИХОДЦЕВА", "ТАТЬЯНА ВЫХОДЦЕВА")}</p>
            <button type="button" onClick={() => { window.location.href = "/#contact"; }} className="inline-block border border-[hsl(var(--foreground))] px-9 py-3.5 text-[10px] tracking-[0.25em] hover:bg-[hsl(var(--foreground))] hover:text-white transition-colors">
              {L("ЗАПИСАТИСЯ НА КОНСУЛЬТАЦІЮ →", "ЗАПИСАТЬСЯ НА КОНСУЛЬТАЦИЮ →")}
            </button>
          </div>
        </article>

        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} {L("Тетяна Виходцева", "Татьяна Выходцева")} · PSYcenter
        </footer>
      </div>
    </>
  );
}

function ArticleLovePage() {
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
        <title>{L("Любов це не біль | PSYcenter", "Любовь это не боль | PSYcenter")}</title>
        <meta name="description" content="Про те, чому обирати себе — не егоїзм. Особистий текст Тетяни Виходцевої." />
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

        <article className="mx-auto max-w-[680px] px-6 py-20 lg:py-24">
          <p className="text-[10px] tracking-[0.35em] text-[hsl(var(--muted-foreground))] mb-6 text-center">{L("ОСОБИСТЕ", "ЛИЧНОЕ")}</p>
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.4rem)] font-light leading-[1.15] text-center mb-14">{L("Любов це не біль", "Любовь это не боль")}</h1>
          <div className="space-y-6">
            <p className="font-display text-[1.15rem] text-center text-[hsl(var(--foreground))] my-10">{L(`Моя молитва. Моя мантра.`, `Моя молитва. Моя мантра.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Між тобою і собою я завжди обираю себе.`, `Между тобой и собой я выбираю всегда себя.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Я обираю свої почуття. Свою любов і свій біль. Вони мої маяки на шляху до мого щастя — тільки мої почуття визначають, як мені. У кожну секунду життя. Вони і тільки вони. Вони — це і є я.`, `Я выбираю свои чувства. Свою любовь и свою боль. Они мои маяки на пути к моему счастью — только мои чувства определяют, как мне. В каждую секунду жизни. Они и только они. Они это и есть я.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Я безперервно зв’язана зі своїми почуттями та емоціями. Як можна їх придушити чи ігнорувати? Це те саме, що ігнорувати біль у тілі. Безглуздо, коли болить серце чи голова, вдавати, що цього немає. Зрештою настане смерть, якщо вчасно не вжити заходів і не усунути причину хвороби.`, `Я непрерывно связана со своими чувствами и эмоциями. Как можно их подавить или игнорировать? Это всё равно что игнорировать боль в теле. Глупо, когда болит сердце или голова, делать вид, что этого нет. В конце концов наступит смерть, если вовремя не принять меры и не устранить причину болезни.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Так і з почуттями: якщо придушувати й ігнорувати біль, можна померти просто всередині себе. І все. Там залишиться інша людина панувати. А я ж сама віддала їй владу, коли між нею і собою обрала її.`, `Так и с чувствами: если подавлять и игнорировать боль, то можно умереть прямо внутри себя. И всё. Там останется другой человек властвовать. А ведь я сама отдала ему власть, когда между ним и собой выбрала его.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`І ні, це не про горезвісний егоїзм. Це про радість — про мою, про особисту. Про те, що є радість і є біль. І байдуже, що кажуть: без болю немає щастя. Дурниці й тупі відмовки — хто мазохіст, нехай той із болем і живе. Я точно знаю, як у радості жити роками. Знаю, як за бажання двох людей це зберігати й підтримувати: можна будь-який біль одне одного прийняти, зрозуміти, трансформувати і відпустити за день.`, `И нет, это не о пресловутом эгоизме. Это о радости — о моей, о личной. О том, что есть радость и есть боль. И плевать, что говорят: без боли нет счастья. Чушь и тупые отмазки — вот кто мазохист, пусть тот с болью и живёт. Я точно знаю, как в радости жить годами. Знаю, как при желании двух людей это сохранять и поддерживать: можно любую боль друг друга принять, понять, трансформировать и отпустить за день.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`А найголовніше — якщо померти всередині себе, то той, заради кого була ця безглузда смерть, обов’язково піде. Адже в нього вже є він — навіщо йому твоє порожнє тіло, без особистості? Який сенс любити мертве, коли навколо стільки живого?`, `А самое главное — если умереть внутри себя, то тот, ради кого была эта бессмысленная смерть, обязательно уйдёт. Ведь у него уже есть он — зачем ему твоё пустое тело, без личности? Какой смысл любить мёртвое, когда вокруг столько живого?`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`І є люди, які нескінченно готові грати в ці ігри: вбиваючи одне в одному живе, оселяючись і пануючи там. Але над чим? Якщо все просто померло, поки тривав цей найбезглуздіший бій.`, `И есть люди, которые бесконечно готовы играть в эти игры: убивая друг в друге живое, поселяясь и властвуя там. Но над чем? Если всё просто умерло, пока шёл этот самый бессмысленный бой.`)}</p>
            <p className="font-display text-[1.15rem] text-center text-[hsl(var(--foreground))] my-10">{L(`Моя мантра. Моя молитва.`, `Моя мантра. Моя молитва.`)}</p>
            <p className="text-[15px] leading-[1.9] text-[hsl(var(--muted-foreground))]">{L(`Між тобою і собою я завжди обираю себе. Щоб ти міг любити в мені те, найживіше. І я завжди могла любити тебе в тобі, а себе в собі.`, `Между тобой и собой я выбираю всегда себя. Чтобы ты мог любить во мне то, самое живое. И я всегда могла любить тебя в тебе, а себя в себе.`)}</p>
          </div>
          <div className="mt-16 border-t border-[hsl(var(--border))] pt-8 text-center">
            <p className="text-[11px] tracking-[0.2em] text-[hsl(var(--muted-foreground))] mb-7">{L("ТЕТЯНА ВИХОДЦЕВА", "ТАТЬЯНА ВЫХОДЦЕВА")}</p>
            <button type="button" onClick={() => { window.location.href = "/#contact"; }} className="inline-block border border-[hsl(var(--foreground))] px-9 py-3.5 text-[10px] tracking-[0.25em] hover:bg-[hsl(var(--foreground))] hover:text-white transition-colors">
              {L("ЗАПИСАТИСЯ НА КОНСУЛЬТАЦІЮ →", "ЗАПИСАТЬСЯ НА КОНСУЛЬТАЦИЮ →")}
            </button>
          </div>
        </article>

        <footer className="border-t border-[hsl(var(--border))] py-10 text-center text-[11px] text-[hsl(var(--muted-foreground))]">
          © {new Date().getFullYear()} {L("Тетяна Виходцева", "Татьяна Выходцева")} · PSYcenter
        </footer>
      </div>
    </>
  );
}

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/mental-panacea" element={<MentalPanaceaPage />} />
                <Route path="/praktykum" element={<PraktykumPage />} />
                <Route path="/transy" element={<TransyPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/oferta" element={<OfertaPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/lyubov" element={<ArticleLovePage />} />
                    <Route path="/hto-ty" element={<ArticleWhoPage />} />
                <Route path="*" element={<LandingPage />} />
            </Routes>
        </Router>
    );
}

export default App;
