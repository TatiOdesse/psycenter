import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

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

export default ArticleWhoPage;
