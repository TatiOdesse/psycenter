import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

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

export default ArticleLovePage;
