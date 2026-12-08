import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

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

export default PrivacyPage;
