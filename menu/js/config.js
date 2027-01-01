window.ONE_MENU_CONFIG = {
  languages: ["he", "en", "ru"],

  currency: "₪",

  idleSeconds: 150,
  idleWarnSeconds: 20,

  myList: false,

  petals: 1,
  petalSize: 1,
  petalOpacity: 1,
  petalsInFront: true,

  refreshHours: 4,

  notes: {
    allergens: {
      he: "המנות מכילות אלרגנים, בין היתר דגים, פירות ים, גלוטן, חלב, ביצים, בוטנים, שומשום, סויה וחרדל. ייתכן שהמנות מכילות גם אלרגנים נוספים שלא פורטו כאן.",
      en: "Our dishes contain allergens, among them fish, seafood, gluten, milk, eggs, peanuts, sesame, soy and mustard. They may also contain other allergens that are not listed here.",
      ru: "Наши блюда содержат аллергены, в том числе рыбу, морепродукты, глютен, молоко, яйца, арахис, кунжут, сою и горчицу. В них могут быть и другие аллергены, не указанные здесь.",
    },
    allergy: {
      he: "רגישות או אלרגיה למזון? אנא עדכנו את הצוות לפני ההזמנה.",
      en: "Food allergy or sensitivity? Please tell our staff before ordering.",
      ru: "Аллергия или пищевая непереносимость? Пожалуйста, сообщите об этом официанту до заказа.",
    },
    substitutions: {
      he: "ייתכנו שינויים בהתאם לזמינות חומרי הגלם: מרכיב שחסר עשוי להיות מוחלף במרכיב דומה.",
      en: "Dishes may vary depending on the availability of ingredients: a missing ingredient may be replaced with a similar one.",
      ru: "Возможны изменения в зависимости от наличия продуктов: отсутствующий ингредиент может быть заменён похожим.",
    },
    photos: {
      he: "התמונות להמחשה בלבד. תפאורה ופריטים נלווים שמופיעים בצילומים (קישוטים, בקבוקים, מנות ברקע וכדומה) אינם כלולים במנה ואינם נמכרים כחלק ממנה.",
      en: "Photos are for illustration only. Props and other items shown in them (decorations, bottles, dishes in the background and the like) are not included in the dish and are not sold as part of it.",
      ru: "Фотографии носят иллюстративный характер. Декор и другие предметы на снимках (украшения, бутылки, блюда на заднем плане и т. п.) не входят в блюдо и не продаются вместе с ним.",
    },
    photoCaption: {
      he: "התמונה להמחשה בלבד",
      en: "Photo for illustration only",
      ru: "Фото носит иллюстративный характер",
    },
  },

  accessibility: {
    statement: {
      he: [
        { p: ["one סושי בר רואה חשיבות רבה במתן שירות שוויוני, מכבד ונגיש לכל אורחיו, ופועל כדי שגם התפריט הדיגיטלי יהיה נגיש לאנשים עם מוגבלות."] },
        { h: "נגישות התפריט הדיגיטלי", p: [
          "התפריט הותאם בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013, ולתקן ישראלי 5568 חלק 1 (המבוסס על הנחיות WCAG 2.0), ברמה AA.",
          "בין ההתאמות: ניווט מלא במקלדת, התאמה לקוראי מסך, הגדלת הטקסט והגדלת התצוגה (זום), מצב ניגודיות גבוהה, עצירת אנימציות, והתראה לפני שהתפריט חוזר מעצמו למסך הפתיחה.",
          "ההתאמות נמצאות מאחורי כפתור הנגישות – במסך הפתיחה, בתפריט ובעמוד של כל מנה.",
        ] },
        { h: "מה נבדק ומה עדיין לא", p: [
          "התפריט נבדק בכלי בדיקה אוטומטי, בניווט מקלדת ובמדידת ניגודיות צבעים, בדפדפן מבוסס Chromium. הוא מיועד לפעול גם ב-Safari באייפד ובאייפון.",
          "התפריט עדיין לא נבדק עם קורא מסך במכשיר נייד (VoiceOver או TalkBack). ייתכן שיימצאו בו חלקים שאינם נגישים באופן מלא; אנו ממשיכים לשפר ונשמח לקבל הערות.",
        ] },
        { h: "במסעדה", p: [
          "לבקשתכם, צוות המסעדה יקריא את התפריט ויתאר את המנות.",
        ] },
        { h: "פניות בנושא נגישות", p: [
          "נתקלתם בקושי, או שאתם זקוקים להתאמה? ניתן לפנות אל וואן סושי בר בטלפון 08-6489237.",
          "ניתן לפנות גם לצוות המסעדה.",
        ] },
        { p: ["הצהרה זו עודכנה ב-28.12.2026."] },
      ],
      en: [
        { p: ["one sushi bar wants every guest to be served equally and with respect, and works to make its digital menu accessible to people with disabilities."] },
        { h: "Accessibility of the digital menu", p: [
          "The menu was adapted in line with the Israeli Equal Rights for Persons with Disabilities (Service Accessibility Adjustments) Regulations, 2013, and with Israeli Standard 5568 part 1 (based on the WCAG 2.0 guidelines), level AA.",
          "Among the adaptations: full keyboard navigation, support for screen readers, larger text and zoom, a high-contrast mode, stopping the animations, and a warning before the menu returns to the start screen by itself.",
          "You find them behind the accessibility button – on the start screen, in the menu and on every dish page.",
        ] },
        { h: "What was tested, and what was not yet", p: [
          "The menu was tested with an automated checker, with keyboard navigation and by measuring colour contrast, in a Chromium-based browser. It is meant to work in Safari on iPad and iPhone as well.",
          "It has not yet been tested with a screen reader on a mobile device (VoiceOver or TalkBack). Some parts may still not be fully accessible; we keep improving the menu and are glad to hear from you.",
        ] },
        { h: "In the restaurant", p: [
          "On request, our staff will read the menu aloud and describe the dishes.",
        ] },
        { h: "Contact about accessibility", p: [
          "Having difficulty, or need an adjustment? You can reach one sushi bar by phone: 08-6489237.",
          "You can also turn to the staff in the restaurant.",
        ] },
        { p: ["This statement was updated on 28 December 2026."] },
      ],
      ru: [
        { p: ["one sushi bar стремится обслуживать всех гостей на равных и с уважением и делает своё цифровое меню доступным для людей с ограниченными возможностями."] },
        { h: "Доступность цифрового меню", p: [
          "Меню адаптировано в соответствии с израильскими правилами о равных правах людей с ограниченными возможностями (обеспечение доступности услуг) 2013 года и израильским стандартом 5568, часть 1 (на основе рекомендаций WCAG 2.0), уровень AA.",
          "Среди адаптаций: полное управление с клавиатуры, поддержка программ экранного доступа, увеличение текста и масштаба, режим высокой контрастности, остановка анимации и предупреждение перед тем, как меню само вернётся на стартовый экран.",
          "Они находятся за кнопкой «Доступность» – на стартовом экране, в меню и на странице каждого блюда.",
        ] },
        { h: "Что проверено, а что пока нет", p: [
          "Меню проверено автоматическим инструментом, навигацией с клавиатуры и измерением контрастности цветов в браузере на основе Chromium. Оно рассчитано и на Safari на iPad и iPhone.",
          "Меню пока не проверялось с программой экранного доступа на мобильном устройстве (VoiceOver или TalkBack). Некоторые его части могут быть доступны не полностью; мы продолжаем улучшать меню и будем рады вашим замечаниям.",
        ] },
        { h: "В ресторане", p: [
          "По вашей просьбе персонал прочитает меню вслух и расскажет о блюдах.",
        ] },
        { h: "Обращения по вопросам доступности", p: [
          "Возникли трудности или нужна помощь? С one sushi bar можно связаться по телефону 08-6489237.",
          "Можно также обратиться к персоналу ресторана.",
        ] },
        { p: ["Заявление обновлено 28 декабря 2026 г."] },
      ],
    },
  },
};
