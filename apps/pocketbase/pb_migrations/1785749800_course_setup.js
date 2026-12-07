/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    const users = app.findCollectionByNameOrId("users");
    if (!users.fields.getByName("has_access")) {
      users.fields.add(new BoolField({ name: "has_access" }));
    }
    if (!users.fields.getByName("bio")) {
      users.fields.add(new TextField({ name: "bio", max: 500 }));
    }
    app.save(users);

    // 1. Leads from the landing page (anonymous submissions).
    let leads;
    try {
      leads = app.findCollectionByNameOrId("leads");
    } catch (_) {
      leads = new Collection({
        type: "base",
        name: "leads",
        listRule: null,
        viewRule: null,
        createRule: "",
        updateRule: null,
        deleteRule: null,
        fields: [
          { name: "name", type: "text", required: true, max: 120 },
          { name: "email", type: "email", required: true },
          { name: "note", type: "text", max: 500 },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        ],
      });
      app.save(leads);
    }

    // 2. Course lessons — readable by signed-in members.
    let lessons;
    try {
      lessons = app.findCollectionByNameOrId("lessons");
    } catch (_) {
      lessons = new Collection({
        type: "base",
        name: "lessons",
        listRule: "@request.auth.id != ''",
        viewRule: "@request.auth.id != ''",
        createRule: null,
        updateRule: null,
        deleteRule: null,
        fields: [
          { name: "order_index", type: "number", onlyInt: true },
          { name: "title", type: "text", required: true, max: 200 },
          { name: "summary", type: "text", max: 500 },
          { name: "duration", type: "text", max: 40 },
          { name: "video_url", type: "text", max: 500 },
          { name: "content", type: "editor" },
          { name: "task", type: "text", max: 1000 },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        ],
      });
      app.save(lessons);
    }

    // 3. Personal journal entries — owner only.
    try {
      app.findCollectionByNameOrId("journal_entries");
    } catch (_) {
      const journal = new Collection({
        type: "base",
        name: "journal_entries",
        listRule: "@request.auth.id != '' && @request.auth.id = owner",
        viewRule: "@request.auth.id != '' && @request.auth.id = owner",
        createRule: "@request.auth.id != '' && @request.auth.id = @request.body.owner",
        updateRule: "@request.auth.id != '' && @request.auth.id = owner",
        deleteRule: "@request.auth.id != '' && @request.auth.id = owner",
        fields: [
          { name: "text", type: "text", required: true, max: 5000 },
          { name: "mood", type: "select", maxSelect: 1, values: ["спокій", "тривога", "сум", "радість", "злість"] },
          {
            name: "lesson",
            type: "relation",
            maxSelect: 1,
            collectionId: lessons.id,
            cascadeDelete: false,
          },
          {
            name: "owner",
            type: "relation",
            required: true,
            maxSelect: 1,
            collectionId: users.id,
            cascadeDelete: true,
          },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        ],
      });
      app.save(journal);
    }

    // Seed lessons
    const seed = [
      {
        order_index: 1,
        title: "Модуль 1. Знайомство з собою",
        summary: "Як влаштована психіка і чому ми реагуємо саме так.",
        duration: "18 хв",
        content:
          "<p>У першому модулі ми розбираємо базову карту психіки: емоції, тіло, думки та поведінка. Ви навчитеся помічати автоматичні реакції та відділяти факт від інтерпретації.</p><p>Практика цього тижня — щоденне сканування стану двічі на день.</p>",
        task: "Опишіть три ситуації цього тижня, коли ваша реакція здалася вам сильнішою за подію. Що саме її запустило?",
      },
      {
        order_index: 2,
        title: "Модуль 2. Тривога та її мова",
        summary: "Що тривога намагається сказати і як з нею домовлятися.",
        duration: "22 хв",
        content:
          "<p>Тривога — не ворог, а сигнальна система. Ми розглянемо цикл тривоги, техніку заземлення 5-4-3-2-1 та дихання за схемою 4-6.</p>",
        task: "Проведіть техніку заземлення тричі за тиждень і запишіть, що змінювалось у тілі до та після.",
      },
      {
        order_index: 3,
        title: "Модуль 3. Межі та відмова",
        summary: "Як говорити «ні» без провини.",
        duration: "20 хв",
        content:
          "<p>Межі — це не стіна, а форма турботи про стосунки. Розбираємо формулу відмови: факт, почуття, потреба, прохання.</p>",
        task: "Сформулюйте письмово одну відмову, яку ви давно відкладаєте. Використайте формулу з чотирьох кроків.",
      },
      {
        order_index: 4,
        title: "Модуль 4. Внутрішній критик",
        summary: "Звідки береться самокритика і як її переписати.",
        duration: "25 хв",
        content:
          "<p>Досліджуємо походження критичного голосу, вчимося відрізняти вимогливість від жорстокості та тренуємо мову підтримки до себе.</p>",
        task: "Запишіть три типові фрази вашого критика та переформулюйте їх так, як сказав би близький друг.",
      },
      {
        order_index: 5,
        title: "Модуль 5. Опора в собі",
        summary: "Персональний план стійкості на наступні 90 днів.",
        duration: "24 хв",
        content:
          "<p>Збираємо все разом: ресурси, ритуали, сигнали раннього вигорання та план дій. Ви складаєте власну карту опор.</p>",
        task: "Складіть список із семи опор: люди, дії, місця, тіло, сенси. Позначте, що з цього доступне вам уже сьогодні.",
      },
    ];

    for (const item of seed) {
      const existing = app.findRecordsByFilter(
        "lessons",
        "order_index = {:i}",
        "",
        1,
        0,
        { i: item.order_index },
      );
      if (existing.length > 0) continue;
      const rec = new Record(lessons);
      for (const key of Object.keys(item)) {
        rec.set(key, item[key]);
      }
      app.save(rec);
    }
  },
  (app) => {
    for (const name of ["journal_entries", "lessons", "leads"]) {
      try {
        app.delete(app.findCollectionByNameOrId(name));
      } catch (_) {
        /* noop */
      }
    }
  },
);
