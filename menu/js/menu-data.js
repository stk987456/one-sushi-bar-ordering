window.ONE_MENU = {
  categories: [
    { id: "rolls",    group: "sushi", pieces: 8, kanji: "巻物",   mark: "巻", title: { he: "רולים",      en: "Rolls",        ru: "Роллы" } },
    { id: "nigiri",   group: "sushi", pieces: 2, kanji: "握り",   mark: "握", title: { he: "ניגירי",     en: "Nigiri",       ru: "Нигири" } },
    { id: "maki",     group: "sushi", pieces: 6, kanji: "海苔巻", mark: "巻", title: { he: "מאקי",       en: "Maki",         ru: "Маки" } },
    { id: "hot",      group: "sushi", pieces: 8, kanji: "揚げ巻", mark: "揚", title: { he: "סושי חם",    en: "Hot Sushi",    ru: "Горячие роллы" } },
    { id: "specials", group: "sushi", pieces: 8, kanji: "特選",   mark: "特", title: { he: "ספיישלים",   en: "Specials",     ru: "Фирменные" } },
    { id: "combos",   group: "sushi",            kanji: "盛合せ", mark: "盛", title: { he: "קומבינציות", en: "Combinations", ru: "Сеты" } },
    { id: "starters", group: "kitchen", kanji: "前菜",   mark: "前", title: { he: "מנות פתיחה", en: "Starters",   ru: "Закуски" } },
    { id: "salads",   group: "kitchen", kanji: "サラダ", mark: "菜", title: { he: "סלטים",      en: "Salads",     ru: "Салаты" } },
    { id: "rice",     group: "kitchen", kanji: "御飯",   mark: "飯", title: { he: "אורז",       en: "Rice",       ru: "Рис" } },
    { id: "kids",     group: "kitchen", kanji: "お子様", mark: "子", title: { he: "מנות ילדים", en: "Kids’ Menu", ru: "Детское меню" },
      note: {
        he: "בקניית מנת ילדים מקבלים שתיה קלה לבחירה: קולה / ספרייט / פאנטה / פיוזטי",
        en: "Every kids’ dish comes with a soft drink of your choice: Coke / Sprite / Fanta / Fuze\u00a0Tea",
        ru: "К каждому детскому блюду — напиток на выбор: кола / спрайт / фанта / Fuze\u00a0Tea",
      } },
    { id: "wok",      group: "kitchen", kanji: "炒め物", mark: "炒", title: { he: "מוקפצים",    en: "Stir-Fries", ru: "Вок" } },
  ],

  dishes: [
    {
      id: "classic-fish",
      cat: "rolls",
      name: { he: "קלאסי פיש", en: "Classic Fish", ru: "Классик фиш" },
      price: 51,
      desc: {
        he: "סלמון, ילוטייל, אבוקדו, עירית, שיטאקה, במעטפת ילוטייל וסלמון בציפוי של שומשום שחור קלוי, שבבי פנקו קריספי, פניני אורז, מיקרו רוקט",
        en: "Salmon, yellowtail, avocado, chives and shiitake, wrapped in yellowtail and salmon and topped with toasted black sesame, crispy panko flakes, rice pearls and micro arugula",
        ru: "Лосось, желтохвост, авокадо, шнитт-лук (ирит) и шиитаке; покрыт желтохвостом и лососем; сверху — обжаренный чёрный кунжут, хрустящие сухари панко, рисовые шарики и микрозелень рукколы",
      },
      photos: [{ src: "classic-fish", w: 1600, h: 1069 }],
    },
    {
      id: "cheese-roll",
      cat: "rolls",
      name: { he: "צ׳יז רול", en: "Cheese Roll", ru: "Чиз ролл" },
      price: 54,
      desc: {
        he: "סלמון / טונה אדומה, גבינת קרים צ׳יז / סנט מור / ברי צרפתי / רוקפור-בלו, אבוקדו, עירית, שיטאקה, קנפיו, בציפוי שבבי פנקו קריספי, עירית קצוצה ועלי מיקרו רוקט",
        en: "Salmon or red tuna, your choice of cream cheese, Sainte-Maure, French Brie or Roquefort blue, with avocado, chives, shiitake and kanpyo, topped with crispy panko flakes, chopped chives and micro arugula leaves",
        ru: "Лосось или тунец, сыр на выбор (сливочный, козий сент-мор, французский бри или рокфор), авокадо, шнитт-лук (ирит), шиитаке и тыква канпио; сверху — хрустящие сухари панко, рубленый шнитт-лук и микрозелень рукколы",
      },
      photos: [{ src: "cheese-roll", w: 1600, h: 1069 }],
      choices: [
        {
          label: { he: "דג", en: "Fish", ru: "Рыба" },
          options: { he: ["סלמון", "טונה אדומה"], en: ["Salmon", "Red tuna"], ru: ["Лосось", "Тунец"] },
        },
        {
          label: { he: "גבינה", en: "Cheese", ru: "Сыр" },
          options: {
            he: ["קרים צ׳יז", "סנט מור", "ברי צרפתי", "רוקפור-בלו"],
            en: ["Cream cheese", "Sainte-Maure", "French Brie", "Roquefort blue"],
            ru: ["Сливочный сыр", "Козий сент-мор", "Французский бри", "Рокфор"],
          },
        },
      ],
    },
    {
      id: "a-roll",
      cat: "rolls",
      name: { he: "A-ROLL", en: "A-Roll", ru: "A-Roll" },
      price: 55,
      desc: {
        he: "סלמון, אספרגוס, מלפפון, קרים צ׳יז, שיטאקה, במעטפת סלמון וסלמון צלוי, אבוקדו ומלפפון, בציפוי סביצ׳ה סלמון, נגיעות טוביקו כתום, פניני אורז, שבבי פנקו, נבטי חמניה יפניים ועירית קצוצה",
        en: "Salmon, asparagus, cucumber, cream cheese and shiitake, wrapped in fresh and grilled salmon, avocado and cucumber, topped with salmon ceviche, touches of orange tobiko, rice pearls, panko flakes, Japanese sunflower sprouts and chopped chives",
        ru: "Лосось, спаржа, огурец, сливочный сыр и шиитаке; покрыт свежим и жареным лососем, авокадо и огурцом; сверху — севиче из лосося, оранжевая тобико, рисовые шарики, панко, японские ростки подсолнечника и рубленый шнитт-лук (ирит)",
      },
      photos: [{ src: "a-roll", w: 1600, h: 1200 }],
    },
    {
      id: "grilled-salmon-roll",
      cat: "rolls",
      name: { he: "רול סלמון צלוי", en: "Grilled Salmon Roll", ru: "Ролл с жареным лососем" },
      price: 51,
      desc: {
        he: "סלמון צלוי, אבוקדו, קנפיו, מלפפון, במעטפת בטטה ומלפפון, בציפוי שבבי בטטה קריספית, שבבי פנקו ונבטי חמניות",
        en: "Grilled salmon, avocado, kanpyo and cucumber, wrapped in sweet potato and cucumber, topped with crispy sweet-potato flakes, panko flakes and sunflower sprouts",
        ru: "Жареный лосось, авокадо, тыква канпио и огурец; покрыт бататом и огурцом; сверху — хрустящая соломка из батата, панко и ростки подсолнечника",
      },
      photos: [{ src: "grilled-salmon-roll", w: 1600, h: 1069 }],
    },
    {
      id: "fusion-roll",
      cat: "rolls",
      name: { he: "פיוז׳ן רול", en: "Fusion Roll", ru: "Фьюжн ролл" },
      price: 64,
      desc: {
        he: "סלמון, אבוקדו, עירית, שיטאקה, קנפיו, עטוף במעטפת של סלמון ואבוקדו, בציפוי סביצ׳ה של סלמון ואבוקדו, שבבי פנקו, פניני אורז, נגיעות של קוויאר אדום וביצי טוביקו ירוקות",
        en: "Salmon, avocado, chives, shiitake and kanpyo, wrapped in salmon and avocado, topped with salmon-and-avocado ceviche, panko flakes and rice pearls, with touches of red caviar and green tobiko",
        ru: "Лосось, авокадо, шнитт-лук (ирит), шиитаке и тыква канпио; покрыт лососем и авокадо; сверху — севиче из лосося и авокадо, панко, рисовые шарики, красная икра и зелёная тобико",
      },
      photos: [{ src: "fusion-roll", w: 1600, h: 1069 }],
    },
    {
      id: "spicy-roll",
      cat: "rolls",
      name: { he: "ספייסי רול", en: "Spicy Roll", ru: "Спайси ролл" },
      price: 51,
      desc: {
        he: "סלמון / טונה אדומה, מלפפון, קנפיו, גזר, בציפוי רצועות ליים עדינות ודקיקות, שבבי חלפיניו, נגיעות של ספייסי מיונז, פניני אורז, נבטי חמניות, עירית קצוצה",
        en: "Salmon or red tuna, cucumber, kanpyo and carrot, topped with delicate, paper-thin strips of lime, jalapeño flakes, touches of spicy mayo, rice pearls, sunflower sprouts and chopped chives",
        ru: "Лосось или тунец, огурец, тыква канпио и морковь; сверху — нежные тончайшие ломтики лайма, халапеньо, соус спайси, рисовые шарики, ростки подсолнечника и рубленый шнитт-лук (ирит)",
      },
      photos: [{ src: "spicy-roll", w: 1600, h: 1069 }],
      tags: ["spicy"],
      choices: [
        {
          label: { he: "דג", en: "Fish", ru: "Рыба" },
          options: { he: ["סלמון", "טונה אדומה"], en: ["Salmon", "Red tuna"], ru: ["Лосось", "Тунец"] },
        },
      ],
    },
    {
      id: "royal-roll",
      cat: "rolls",
      name: { he: "רויאל רול", en: "Royal Roll", ru: "Роял ролл" },
      price: 63,
      desc: {
        he: "סלמון / סלמון צלוי, קרים צ׳יז / סנט מור, אבוקדו, עירית, שיטאקה, מלפפון, במעטפת סלמון וסלמון צרוב, בציפוי סביצ׳ה סלמון, גבעולי קרים צ׳יז, נגיעות של קוויאר אדום בציפוי שבבי פנקו קריספי, מיקרו רוקט ועירית קצוצה",
        en: "Fresh or grilled salmon, cream cheese or Sainte-Maure, avocado, chives, shiitake and cucumber, wrapped in fresh and seared salmon, topped with salmon ceviche, piped cream cheese, red caviar, crispy panko, micro arugula and chopped chives",
        ru: "Лосось или жареный лосось, сливочный сыр или козий сент-мор, авокадо, шнитт-лук (ирит), шиитаке и огурец; покрыт свежим и опалённым лососем; сверху — севиче из лосося, сливочный сыр, красная икра, панко, микрозелень рукколы и шнитт-лук",
      },
      photos: [{ src: "royal-roll", w: 1600, h: 1069 }],
      choices: [
        {
          label: { he: "דג", en: "Fish", ru: "Рыба" },
          options: { he: ["סלמון", "סלמון צלוי"], en: ["Fresh salmon", "Grilled salmon"], ru: ["Лосось", "Жареный лосось"] },
        },
        {
          label: { he: "גבינה", en: "Cheese", ru: "Сыр" },
          options: { he: ["קרים צ׳יז", "סנט מור"], en: ["Cream cheese", "Sainte-Maure"], ru: ["Сливочный сыр", "Козий сент-мор"] },
        },
      ],
    },
    {
      id: "red-roll",
      cat: "rolls",
      name: { he: "RED ROLL", en: "Red Roll", ru: "Red Roll" },
      price: 62,
      desc: {
        he: "סלמון, אבוקדו, עירית, שיטאקה, קנפיו, במעטפת סלמון וסלמון צרוב, בציפוי סביצ׳ה סלמון, פניני אורז, שבבי פנקו עם נגיעות של קוויאר אדום וביצי טוביקו שחור, מיקרו רוקט",
        en: "Salmon, avocado, chives, shiitake and kanpyo, wrapped in fresh and seared salmon, topped with salmon ceviche, rice pearls and panko flakes, with touches of red caviar, black tobiko and micro arugula",
        ru: "Лосось, авокадо, шнитт-лук (ирит), шиитаке и тыква канпио; покрыт свежим и опалённым лососем; сверху — севиче из лосося, рисовые шарики и панко, красная икра, чёрная тобико и микрозелень рукколы",
      },
      photos: [{ src: "red-roll", w: 1600, h: 1069 }],
    },
    {
      id: "dragon-spicy-roll",
      cat: "rolls",
      name: { he: "דראגון ספייסי רול", en: "Dragon Spicy Roll", ru: "Дракон спайси ролл" },
      price: 53,
      desc: {
        he: "סלמון צלוי, מלפפון, גזר, קנפיו, בציפוי סביצ׳ה טונה אדומה, שבבי חלפיניו, פניני וואסבי, פניני אורז, עירית קצוצה עם נגיעות של ספייסי",
        en: "Grilled salmon, cucumber, carrot and kanpyo, topped with red tuna ceviche, jalapeño flakes, wasabi pearls, rice pearls and chopped chives, with a spicy touch",
        ru: "Жареный лосось, огурец, морковь и тыква канпио; сверху — севиче из тунца, халапеньо, кунжут васаби, рисовые шарики, рубленый шнитт-лук (ирит) и соус спайси",
      },
      photos: [{ src: "dragon-spicy-roll", w: 1200, h: 1600 }],
      tags: ["spicy"],
    },
    {
      id: "veggie-roll",
      cat: "rolls",
      name: { he: "רול צמחוני", en: "Vegetarian Roll", ru: "Вегетарианский ролл" },
      price: 42,
      desc: {
        he: "בטטה צלויה, מלפפון, גזר, קנפיו, שיטאקה, במעטפת בטטה ומלפפון, בציפוי פניני אורז, שבבי פנקו ומיקרו רוקט",
        en: "Roasted sweet potato, cucumber, carrot, kanpyo and shiitake, wrapped in sweet potato and cucumber, topped with rice pearls, panko flakes and micro arugula",
        ru: "Запечённый батат, огурец, морковь, тыква канпио и шиитаке; покрыт бататом и огурцом; сверху — рисовые шарики, панко и микрозелень рукколы",
      },
      photos: [{ src: "veggie-roll", w: 1600, h: 1069 }],
    },
    {
      id: "veggie-cheese-roll",
      cat: "rolls",
      name: { he: "רול גבינות צמחוני", en: "Vegetarian Cheese Roll", ru: "Вегетарианский чиз ролл" },
      price: 42,
      desc: {
        he: "מלפפון, קרים צ׳יז, במעטפת אבוקדו ומלפפון, בציפוי פניני אורז, שבבי פנקו",
        en: "Cucumber and cream cheese, wrapped in avocado and cucumber, topped with rice pearls and panko flakes",
        ru: "Огурец и сливочный сыр; покрыт авокадо и огурцом; сверху — рисовые шарики и панко",
      },
      photos: [{ src: "veggie-cheese-roll", w: 1600, h: 1069 }],
    },
    {
      id: "build-your-roll",
      cat: "rolls",
      name: { he: "רול סושי I/O להרכבה", en: "Build-Your-Own I/O Roll", ru: "Соберите свой ролл I/O" },
      price: 51,
      desc: {
        he: "רול להרכבה כולל מרכיב אחד מרכזי ושלושה מרכיבים נוספים לבחירה",
        en: "A roll you put together yourself: one main ingredient and three more ingredients of your choice",
        ru: "Ролл, который вы собираете сами: один основной ингредиент и три дополнительных на выбор",
      },
      choices: [
        {
          label: { he: "מרכיב מרכזי", en: "Main ingredient", ru: "Основной ингредиент" },
          options: {
            he: ["סלמון", "סלמון צלוי", "סלמון סקין", "ילוטייל", "טונה אדומה", "שרימפס", "שרימפס קראנצ׳י", "צלופח"],
            en: ["Salmon", "Grilled salmon", "Salmon skin", "Yellowtail", "Red tuna", "Shrimp", "Crunchy shrimp", "Eel"],
            ru: ["Лосось", "Жареный лосось", "Кожа лосося", "Желтохвост", "Тунец", "Креветки", "Хрустящие креветки", "Угорь"],
          },
        },
        {
          label: { he: "מרכיבים נוספים", en: "More ingredients", ru: "Дополнительно" },
          options: {
            he: ["אבוקדו", "אספרגוס", "אספרגוס בטמפורה", "גזר", "מלפפון", "בטטה קלויה", "קנפיו", "שיטאקה", "גבינת ברי", "גבינת קרים צ׳יז", "גבינת רוקפור", "גבינת סנט מור", "גבינת מוצרלה"],
            en: ["Avocado", "Asparagus", "Tempura asparagus", "Carrot", "Cucumber", "Roasted sweet potato", "Kanpyo", "Shiitake", "Brie", "Cream cheese", "Roquefort", "Sainte-Maure", "Mozzarella"],
            ru: ["Авокадо", "Спаржа", "Спаржа в темпуре", "Морковь", "Огурец", "Запечённый батат", "Тыква канпио", "Шиитаке", "Бри", "Сливочный сыр", "Рокфор", "Козий сент-мор", "Моцарелла"],
          },
        },
        {
          label: { he: "ציפויים (בתוספת 6 ₪)", en: "Toppings (+ ₪6)", ru: "Покрытие (+ 6 ₪)" },
          options: {
            he: ["סלמון", "סלמון צלוי", "ילוטייל", "טונה אדומה", "פנקו קריספי", "צלופח", "טוביקו ירוק", "טוביקו כתום", "טוביקו שחור", "אבוקדו", "בטטה קלויה", "שבבי בטטה קריספית", "טמפורה חמה"],
            en: ["Salmon", "Grilled salmon", "Yellowtail", "Red tuna", "Crispy panko", "Eel", "Green tobiko", "Orange tobiko", "Black tobiko", "Avocado", "Roasted sweet potato", "Crispy sweet-potato flakes", "Hot tempura"],
            ru: ["Лосось", "Жареный лосось", "Желтохвост", "Тунец", "Хрустящие сухари панко", "Угорь", "Зелёная тобико", "Оранжевая тобико", "Чёрная тобико", "Авокадо", "Запечённый батат", "Хрустящая соломка из батата", "Горячая темпура"],
          },
        },
        {
          label: { he: "ציפוי (בתוספת 18 ₪)", en: "Topping (+ ₪18)", ru: "Покрытие (+ 18 ₪)" },
          options: { he: ["קוויאר אדום"], en: ["Red caviar"], ru: ["Красная икра"] },
        },
      ],
    },

    {
      id: "ultra-nigiri",
      cat: "nigiri",
      name: { he: "אולטרה ניגירי", en: "Ultra Nigiri", ru: "Ультра нигири" },
      price: 32,
      desc: {
        he: [
          "1 יח׳ ניגירי בציפוי סלמון, מעל סביצ׳ה אבוקדו וסלמון עם נגיעות של קוויאר אדום, פניני אורז, שבבי פנקו ומיקרו רוקט",
          "1 יח׳ ניגירי בציפוי סלמון צרוב מעל גבינת קרים צ׳יז ועירית קצוצה, שבבי פנקו",
        ],
        en: [
          "1 pc salmon nigiri topped with avocado-and-salmon ceviche, touches of red caviar, rice pearls, panko flakes and micro arugula",
          "1 pc seared salmon nigiri topped with cream cheese, chopped chives and panko flakes",
        ],
        ru: [
          "1 шт. — нигири с лососем: сверху севиче из авокадо и лосося, красная икра, рисовые шарики, панко и микрозелень рукколы",
          "1 шт. — нигири с опалённым лососем: сверху сливочный сыр, рубленый шнитт-лук (ирит) и панко",
        ],
      },
      photos: [{ src: "ultra-nigiri", w: 1600, h: 1069 }],
    },
    {
      id: "shiro-nigiri",
      cat: "nigiri",
      name: { he: "שירו ניגירי", en: "Shiro Nigiri", ru: "Широ нигири" },
      price: 32,
      desc: {
        he: [
          "1 יח׳ ניגירי ילוטייל בציפוי סביצ׳ה סלמון עם נגיעות של טוביקו שחור, פניני אורז, שבבי פנקו, נבטי חמניות",
          "1 יח׳ ניגירי סלמון בציפוי סביצ׳ה סלמון ואבוקדו, רצועות שקופות ועדינות של ליים, פניני אורז, שבבי פנקו ועירית קצוצה",
        ],
        en: [
          "1 pc yellowtail nigiri topped with salmon ceviche, touches of black tobiko, rice pearls, panko flakes and sunflower sprouts",
          "1 pc salmon nigiri topped with salmon-and-avocado ceviche, delicate see-through strips of lime, rice pearls, panko flakes and chopped chives",
        ],
        ru: [
          "1 шт. — нигири с желтохвостом: сверху севиче из лосося, чёрная тобико, рисовые шарики, панко и ростки подсолнечника",
          "1 шт. — нигири с лососем: сверху севиче из лосося и авокадо, нежные прозрачные ломтики лайма, рисовые шарики, панко и рубленый шнитт-лук (ирит)",
        ],
      },
      photos: [{ src: "shiro-nigiri", w: 1255, h: 1600 }],
    },
    {
      id: "nigiri-2037",
      cat: "nigiri",
      name: { he: "ניגירי 2037", en: "Nigiri 2037", ru: "Нигири 2037" },
      price: 32,
      desc: {
        he: [
          "1 יח׳ ניגירי סלמון סקין צרוב היטב, עם נגיעות סביצ׳ה ספייסי טונה, שבבי חלפיניו, פניני אורז, שבבי פנקו ומיקרו רוקט",
          "1 יח׳ ניגירי סלמון צרוב בציפוי סביצ׳ה סלמון, גבינת קרים צ׳יז, פניני אורז, שבבי פנקו ועירית קצוצה",
        ],
        en: [
          "1 pc well-seared salmon-skin nigiri with touches of spicy tuna ceviche, jalapeño flakes, rice pearls, panko flakes and micro arugula",
          "1 pc seared salmon nigiri topped with salmon ceviche, cream cheese, rice pearls, panko flakes and chopped chives",
        ],
        ru: [
          "1 шт. — нигири с хорошо опалённой кожей лосося: севиче из тунца спайси, халапеньо, рисовые шарики, панко и микрозелень рукколы",
          "1 шт. — нигири с опалённым лососем: сверху севиче из лосося, сливочный сыр, рисовые шарики, панко и рубленый шнитт-лук (ирит)",
        ],
      },
      photos: [{ src: "nigiri-2037", w: 1222, h: 1600 }],
      tags: ["spicy"],
    },

    {
      id: "salmon-maki",
      cat: "maki",
      name: { he: "מאקי סלמון", en: "Salmon Maki", ru: "Маки с лососем" },
      price: 42,
      desc: {
        he: "סלמון, אבוקדו, מלפפון, קנפיו",
        en: "Salmon, avocado, cucumber, kanpyo",
        ru: "Лосось, авокадо, огурец, тыква канпио",
      },
      photos: [{ src: "salmon-maki", w: 1600, h: 1200 }],
    },
    {
      id: "red-tuna-maki",
      cat: "maki",
      name: { he: "מאקי טונה אדומה", en: "Red Tuna Maki", ru: "Маки с тунцом" },
      price: 42,
      desc: {
        he: "טונה אדומה, גזר, מלפפון, בטטה",
        en: "Red tuna, carrot, cucumber, sweet potato",
        ru: "Тунец, морковь, огурец, батат",
      },
      photos: [{ src: "red-tuna-maki", w: 1600, h: 1069 }],
    },

    {
      id: "hot-ceviche",
      cat: "hot",
      name: { he: "סביצ׳ה הוט", en: "Ceviche Hot", ru: "Севиче хот" },
      price: 54,
      desc: {
        he: "סלמון צלוי, אבוקדו, עירית, שיטאקה, קנפיו, עטוף במעטפת חמה של פנקו וטמפורה, בציפוי תערובת סביצ׳ה סלמון, מיקרו רוקט, עם נגיעות של פניני אורז, שבבי פנקו ועירית קצוצה",
        en: "Grilled salmon, avocado, chives, shiitake and kanpyo, wrapped in a hot panko-and-tempura crust, topped with a salmon ceviche mix and micro arugula, with touches of rice pearls, panko flakes and chopped chives",
        ru: "Жареный лосось, авокадо, шнитт-лук (ирит), шиитаке и тыква канпио в горячей корочке из панко и темпуры; сверху — севиче из лосося и микрозелень рукколы, с рисовыми шариками, панко и рубленым шнитт-луком",
      },
      photos: [{ src: "hot-ceviche", w: 1600, h: 1069 }],
    },
    {
      id: "tempura-classic",
      cat: "hot",
      name: { he: "טמפורה קלאסיק", en: "Tempura Classic", ru: "Темпура классик" },
      price: 52,
      desc: {
        he: "סלמון, אבוקדו, שיטאקה, קנפיו, עטוף במעטפת חמה של פנקו וטמפורה אסייתית, נבטי חמניה",
        en: "Salmon, avocado, shiitake and kanpyo, wrapped in a hot crust of panko and Asian tempura, with sunflower sprouts",
        ru: "Лосось, авокадо, шиитаке и тыква канпио в горячей корочке из панко и азиатской темпуры, с ростками подсолнечника",
      },
      photos: [{ src: "tempura-classic", w: 1600, h: 1069 }],
    },
    {
      id: "hot-safari",
      cat: "hot",
      name: { he: "הוט ספארי", en: "Hot Safari", ru: "Хот сафари" },
      price: 54,
      desc: {
        he: "סלמון צלוי, גבינת BRI LE_FRANCE, אבוקדו, שיטאקה, אפוי בתנור במעטפת חמה של פנקו צבעוני וקריספי",
        en: "Grilled salmon, French Brie, avocado and shiitake, oven-baked in a hot crust of colourful crispy panko",
        ru: "Жареный лосось, французский бри, авокадо и шиитаке; запекается в духовке в горячей корочке из цветных хрустящих сухарей панко",
      },
      photos: [{ src: "hot-safari", w: 1600, h: 1069 }],
    },
    {
      id: "cheesy-hot",
      cat: "hot",
      name: { he: "צ׳יזי הוט", en: "Cheesy Hot", ru: "Чизи хот" },
      price: 57,
      pieces: 6,
      desc: {
        he: "סלמון, אבוקדו, מוצרלה / סנט מור, שיטאקה, קנפיו, עטוף במעטפת חמה של פנקו וטמפורה, בציפוי גבעולי קרים צ׳יז, עירית קצוצה ותערובת סביצ׳ה יפנית של סלמון, אבוקדו, שבבי אורז ומיקרו רוקט",
        en: "Salmon, avocado, mozzarella or Sainte-Maure, shiitake and kanpyo, wrapped in a hot panko-and-tempura crust, topped with piped cream cheese, chopped chives and a Japanese ceviche mix of salmon, avocado, rice flakes and micro arugula",
        ru: "Лосось, авокадо, моцарелла или козий сент-мор, шиитаке и тыква канпио в горячей корочке из панко и темпуры; сверху — сливочный сыр, рубленый шнитт-лук (ирит) и японское севиче из лосося, авокадо, рисовых шариков и микрозелени рукколы",
      },
      photos: [{ src: "cheesy-hot", w: 1600, h: 1069 }],
      choices: [
        {
          label: { he: "גבינה", en: "Cheese", ru: "Сыр" },
          options: { he: ["מוצרלה", "סנט מור"], en: ["Mozzarella", "Sainte-Maure"], ru: ["Моцарелла", "Козий сент-мор"] },
        },
      ],
    },
    {
      id: "hot-crunchy-shrimps",
      cat: "hot",
      name: { he: "HOT CRUNCHY SHRIMP’S", en: "Hot Crunchy Shrimp’s", ru: "Hot Crunchy Shrimp’s" },
      price: 55,
      desc: {
        he: "שרימפס קראנצ׳י, אבוקדו, עירית, סורימי, קנפיו, עטוף במעטפת חמה של פנקו וטמפורה, בציפוי של סי-פוד סביצ׳ה ושבבי עירית קצוצה",
        en: "Crunchy shrimp, avocado, chives, surimi and kanpyo, wrapped in a hot panko-and-tempura crust, topped with seafood ceviche and chopped chives",
        ru: "Хрустящие креветки, авокадо, шнитт-лук (ирит), сурими и тыква канпио в горячей корочке из панко и темпуры; сверху — севиче из морепродуктов и рубленый шнитт-лук",
      },
      photos: [{ src: "hot-crunchy-shrimps", w: 1600, h: 1069 }],
    },

    {
      id: "spicy-seared-tuna",
      cat: "specials",
      name: { he: "ספייסי טונה צרובה", en: "Spicy Seared Tuna", ru: "Спайси ролл с опалённым тунцом" },
      price: 54,
      desc: {
        he: "רצועות טונה צרובה, מלפפון, גזר, קנפיו, בציפוי סביצ׳ה טונה אדומה, מעל רצועות ליים עדינות, פניני אורז, שבבי פנקו, חלפיניו אדום ונבטי חמניות",
        en: "Strips of seared tuna, cucumber, carrot and kanpyo, topped with red tuna ceviche over delicate strips of lime, with rice pearls, panko flakes, red jalapeño and sunflower sprouts",
        ru: "Ломтики опалённого тунца, огурец, морковь и тыква канпио; сверху — севиче из тунца на нежных ломтиках лайма, рисовые шарики, панко, красный халапеньо и ростки подсолнечника",
      },
      photos: [{ src: "spicy-seared-tuna", w: 1600, h: 1200 }],
      tags: ["spicy"],
    },
    {
      id: "cheese-shrimps",
      cat: "specials",
      name: { he: "צ׳יז שרימפס", en: "Cheese Shrimps", ru: "Чиз ролл с креветками" },
      price: 55,
      desc: {
        he: "שרימפס, גבינת קרים צ׳יז / סנט מור / ברי צרפתי / רוקפור-בלו, אבוקדו, עירית, סורימי, שיטאקה, קנפיו, בציפוי טוביקו כתום וטוביקו שחור, פניני אורז, שבבי פנקו ונבטי חמניות",
        en: "Shrimp, your choice of cream cheese, Sainte-Maure, French Brie or Roquefort blue, with avocado, chives, surimi, shiitake and kanpyo, topped with orange and black tobiko, rice pearls, panko flakes and sunflower sprouts",
        ru: "Креветки, сыр на выбор (сливочный, козий сент-мор, французский бри или рокфор), авокадо, шнитт-лук (ирит), сурими, шиитаке и тыква канпио; сверху — оранжевая и чёрная тобико, рисовые шарики, панко и ростки подсолнечника",
      },
      photos: [{ src: "cheese-shrimps", w: 1600, h: 1067 }],
      choices: [
        {
          label: { he: "גבינה", en: "Cheese", ru: "Сыр" },
          options: {
            he: ["קרים צ׳יז", "סנט מור", "ברי צרפתי", "רוקפור-בלו"],
            en: ["Cream cheese", "Sainte-Maure", "French Brie", "Roquefort blue"],
            ru: ["Сливочный сыр", "Козий сент-мор", "Французский бри", "Рокфор"],
          },
        },
      ],
    },
    {
      id: "black-forest-roll",
      cat: "specials",
      name: { he: "BLACK FOREST ROLL", en: "Black Forest Roll", ru: "Black Forest Roll" },
      price: 59,
      desc: {
        he: "סלמון, שיטאקה, אספרגוס קראנצ׳י, גבינת צ׳יז קרים כמהין, בציפוי טוביקו שחור, שבבי זהב 24K, נגיעות של קוויאר אדום ועירית קצוצה",
        en: "Salmon, shiitake, crunchy asparagus and truffle cream cheese, topped with black tobiko, 24K gold flakes, touches of red caviar and chopped chives",
        ru: "Лосось, шиитаке, хрустящая спаржа и сливочный сыр с трюфелем; сверху — чёрная тобико, пищевое золото 24K, красная икра и рубленый шнитт-лук (ирит)",
      },
      photos: [{ src: "black-forest-roll", w: 1600, h: 1069 }],
    },
    {
      id: "mix-gunkan",
      cat: "specials",
      name: { he: "MIX GUNKAN", en: "Mix Gunkan", ru: "Mix Gunkan" },
      price: 41,
      pieces: 3,
      desc: {
        he: [
          "1 יח׳ של גונקאן של קוויאר אדום ומלפפון",
          "1 יח׳ של גונקאן של סביצ׳ה סלמון ואבוקדו בציפוי טוביקו ירוק ופניני אורז",
          "1 יח׳ של גונקאן של ספייסי טונה בציפוי עירית קצוצה",
        ],
        en: [
          "1 pc gunkan with red caviar and cucumber",
          "1 pc gunkan with salmon-and-avocado ceviche, topped with green tobiko and rice pearls",
          "1 pc gunkan with spicy tuna, topped with chopped chives",
        ],
        ru: [
          "1 шт. — гункан с красной икрой и огурцом",
          "1 шт. — гункан с севиче из лосося и авокадо, с зелёной тобико и рисовыми шариками",
          "1 шт. — гункан с тунцом спайси и рубленым шнитт-луком (ирит)",
        ],
      },
      photos: [{ src: "mix-gunkan", w: 1600, h: 1200 }],
    },

    {
      id: "combo-fusion",
      cat: "combos",
      name: { he: "קומבינציית פיוז׳ן", en: "Fusion Combination", ru: "Сет «Фьюжн»" },
      price: 188,
      desc: {
        he: ["צ׳יז רול חדש / טמפורה צ׳יז", "רויאל רול", "פיוז׳ן רול", "2 יח׳ אולטרה ניגירי ו-2 יח׳ גונקאן / סנדוויץ סלמון"],
        en: ["New Cheese Roll or Tempura Cheese", "Royal Roll", "Fusion Roll", "2 pcs Ultra Nigiri and 2 pcs gunkan, or a salmon sandwich"],
        ru: ["Новый чиз ролл или темпура чиз", "Роял ролл", "Фьюжн ролл", "2 шт. ультра нигири и 2 шт. гункан или суши-сэндвич с лососем"],
      },
      photos: [{ src: "combo-fusion", w: 1600, h: 1200 }],
    },
    {
      id: "combo-south-a",
      cat: "combos",
      name: { he: "קומבינציית דרום A", en: "South Combination A", ru: "Сет «Юг» A" },
      price: 172,
      desc: {
        he: ["טמפורה קלאסיק", "הוט ספארי", "רול סלמון צלוי", "סנדוויץ סלמון"],
        en: ["Tempura Classic", "Hot Safari", "Grilled Salmon Roll", "Salmon sandwich"],
        ru: ["Темпура классик", "Хот сафари", "Ролл с жареным лососем", "Суши-сэндвич с лососем"],
      },
      photos: [{ src: "combo-south-a", w: 1600, h: 1200 }],
    },
    {
      id: "combo-south-b",
      cat: "combos",
      name: { he: "קומבינציית דרום B", en: "South Combination B", ru: "Сет «Юг» B" },
      price: 172,
      desc: {
        he: [
          "טמפורה קלאסיק",
          "הוט ספארי",
          "רול סלמון צלוי",
          "1 יח׳ מיני קראנץ בציפוי סביצ׳ה סלמון ואבוקדו מעל נגיעות של קוויאר אדום, 1 יח׳ מיני קראנץ בציפוי ספייסי טונה מעל נגיעות טוביקו שחור, 1 יח׳ מיני קראנץ בציפוי סביצ׳ה סלמון מעל קרים צ׳יז",
        ],
        en: [
          "Tempura Classic",
          "Hot Safari",
          "Grilled Salmon Roll",
          "3 mini crunch: one with salmon-and-avocado ceviche and touches of red caviar, one with spicy tuna and touches of black tobiko, one with salmon ceviche and cream cheese",
        ],
        ru: [
          "Темпура классик",
          "Хот сафари",
          "Ролл с жареным лососем",
          "3 мини-кранча: с севиче из лосося и авокадо и красной икрой, с тунцом спайси и чёрной тобико, с севиче из лосося и сливочным сыром",
        ],
      },
      photos: [{ src: "combo-south-b", w: 1600, h: 1200 }],
    },
    {
      id: "combo-cheesy",
      cat: "combos",
      name: { he: "קומבינציית צ׳יזי", en: "Cheesy Combination", ru: "Сет «Чизи»" },
      price: 183,
      desc: {
        he: ["טמפורה צ׳יז / צ׳יז רול חדש", "רול A", "הוט צ׳יז שרימפס", "סנדוויץ גבינות"],
        en: ["Tempura Cheese or New Cheese Roll", "A-Roll", "Hot Cheese Shrimps", "Cheese sandwich"],
        ru: ["Темпура чиз или новый чиз ролл", "A-Roll", "Хот чиз ролл с креветками", "Сырный суши-сэндвич"],
      },
      photos: [{ src: "combo-cheesy", w: 1600, h: 1200 }],
    },
    {
      id: "combo-spicy",
      cat: "combos",
      name: { he: "ספייסי קומבינשיין", en: "Spicy Combination", ru: "Сет «Спайси»" },
      price: 162,
      desc: {
        he: ["רול ספייסי טונה צרובה", "ספייסי רול", "דראגון רול", "טוביקו סקין רול"],
        en: ["Spicy Seared Tuna Roll", "Spicy Roll", "Dragon Roll", "Tobiko Skin Roll"],
        ru: ["Спайси ролл с опалённым тунцом", "Спайси ролл", "Дракон ролл", "Тобико скин ролл"],
      },
      photos: [{ src: "combo-spicy", w: 1600, h: 1200 }],
      tags: ["spicy"],
    },
    {
      id: "combo-veggie",
      cat: "combos",
      name: { he: "קומבינציית צמחונית", en: "Vegetarian Combination", ru: "Вегетарианский сет" },
      price: 95,
      desc: {
        he: ["רול צמחוני", "צ׳יז רול צמחוני", "מאקי צמחוני", "2 יח׳ קונוס צמחוני"],
        en: ["Vegetarian Roll", "Vegetarian Cheese Roll", "Vegetarian Maki", "2 vegetarian cones"],
        ru: ["Вегетарианский ролл", "Вегетарианский чиз ролл", "Вегетарианские маки", "2 вегетарианских ролла-конуса (темаки)"],
      },
      photos: [{ src: "combo-veggie", w: 1472, h: 984 }],
    },

    {
      id: "seared-tuna-slices",
      cat: "starters",
      name: { he: "נתחי טונה אדומה צרובה", en: "Seared Red Tuna Slices", ru: "Ломтики опалённого тунца" },
      price: 35,
      desc: {
        he: "על מצע דק של רצועות גזר וכרוב בתיבול אסייתי וציפוי שבבי פנקו יפני",
        en: "On a thin bed of carrot and cabbage strips with Asian seasoning, topped with Japanese panko flakes",
        ru: "На тонкой подушке из моркови и капусты соломкой в азиатской заправке; сверху — японские сухари панко",
      },
    },
    {
      id: "asian-eggplant",
      cat: "starters",
      name: { he: "חציל אסייתי", en: "Asian Eggplant", ru: "Баклажан по-азиатски" },
      price: 32,
      desc: {
        he: "בתיבול שום, פלפלים, ג׳ינג׳ר, בצל ירוק ברוטב פיקנטי",
        en: "Seasoned with garlic, peppers, ginger and green onion, in a mildly spicy sauce",
        ru: "С чесноком, перцем, имбирём и зелёным луком в пикантном соусе",
      },
      tags: ["spicy"],
    },
    {
      id: "vietnamese-egg-roll-beef",
      cat: "starters",
      name: { he: "אגרול ויטנאמי בשרי", en: "Vietnamese Beef Egg Rolls", ru: "Вьетнамские спринг-роллы с говядиной" },
      price: 39,
      desc: {
        he: "2 יח׳ אגרול מעלי תחרה דקים ועדינים ביבוא אישי, ממולאים בתערובת משובחת של בקר וירקות מוקפצים בווק בתיבול רוטב אסייתי",
        en: "2 egg rolls in thin, delicate lace wrappers that we import ourselves, filled with a fine mix of beef and vegetables stir-fried in a wok and seasoned with Asian sauce",
        ru: "2 спринг-ролла из тонких и нежных кружевных листов, которые мы привозим сами, с отборной начинкой из говядины и овощей, обжаренных в воке с азиатским соусом",
      },
    },
    {
      id: "vietnamese-egg-roll-veggie",
      cat: "starters",
      name: { he: "אגרול ויטנאמי צמחוני", en: "Vietnamese Vegetarian Egg Rolls", ru: "Вьетнамские вегетарианские спринг-роллы" },
      price: 36,
      desc: {
        he: "2 יח׳ אגרול מעלי תחרה דקים ועדינים ביבוא אישי, ממולאים בתערובת משובחת של מגוון ירקות מוקפצים בווק בתיבול אסייתי",
        en: "2 egg rolls in thin, delicate lace wrappers that we import ourselves, filled with a fine mix of assorted vegetables stir-fried in a wok with Asian seasoning",
        ru: "2 спринг-ролла из тонких и нежных кружевных листов, которые мы привозим сами, с отборной начинкой из разных овощей, обжаренных в воке с азиатскими приправами",
      },
    },
    {
      id: "beef-spring-roll",
      cat: "starters",
      name: { he: "HOT & CRISPY BEEF SPRING ROLL", en: "Hot & Crispy Beef Spring Roll", ru: "Hot & Crispy Beef Spring Roll" },
      price: 33,
      desc: {
        he: "ארבעה רבעים של דפי אורז שקופים בציפוי טמפורה חמה ועיגולי פנקו יפני קריספיים במילוי תערובת של בקר וירקות מוקפצים בווק",
        en: "Four quarters of see-through rice paper coated in hot tempura and crispy Japanese panko rounds, filled with a mix of beef and vegetables stir-fried in a wok",
        ru: "Четыре четвертинки спринг-ролла из прозрачной рисовой бумаги в горячей темпуре и хрустящих японских сухарях панко, с начинкой из говядины и овощей, обжаренных в воке",
      },
    },
    {
      id: "butter-garlic-shrimps",
      cat: "starters",
      name: { he: "שרימפס בחמאה, שמנת ושום", en: "Shrimp in Butter, Cream and Garlic", ru: "Креветки в сливочно-чесночном соусе" },
      price: 68,
      desc: {
        he: "12 יח׳ שרימפס ברוטב חמאה, שמנת, שום ועשבי תיבול. מוגש בתוספת רצועות לחמניות באן אפויות במקום (תוספת רצועות לחמניית באן 5 ₪)",
        en: "12 shrimp in a sauce of butter, cream, garlic and herbs. Served with strips of bun baked in house (extra bun strips ₪5)",
        ru: "12 креветок в соусе из сливочного масла, сливок, чеснока и пряных трав. Подаются с ломтиками булочек бан собственной выпечки (дополнительная порция — 5 ₪)",
      },
    },
    {
      id: "mussels-calamari",
      cat: "starters",
      name: { he: "½ ק״ג מולים וראשי קלמרי", en: "½ kg Mussels and Calamari Heads", ru: "½ кг мидий и щупалец кальмара" },
      price: 54,
      desc: {
        he: "מולים וראשי קלמרי מוקפצים בווק ברוטב אסייתי פיקנטי בתוספת ירקות",
        en: "Mussels and calamari heads stir-fried in a wok in a mildly spicy Asian sauce, with vegetables",
        ru: "Мидии и щупальца кальмара, обжаренные в воке в пикантном азиатском соусе, с овощами",
      },
      tags: ["spicy"],
    },
    {
      id: "gyoza-mix",
      cat: "starters",
      name: { he: "MIX שניאון גיוזה", en: "Gyoza Mix", ru: "Микс гёдза" },
      price: 42,
      desc: {
        he: "2 יח׳ כיסוני גיוזה ממולאים בתערובת פרגית אסייתית ו-2 יח׳ כיסוני גיוזה במילוי ירקות אוטנטית הנעשית במקום",
        en: "2 gyoza dumplings filled with an Asian chicken-thigh mix and 2 gyoza dumplings with an authentic vegetable filling made in house",
        ru: "2 гёдза с начинкой из куриного бедра по-азиатски и 2 гёдза с аутентичной овощной начинкой собственного приготовления",
      },
    },
    {
      id: "mushroom-cheese-mix",
      cat: "starters",
      name: { he: "מיקס פטריות וגבינות", en: "Mushroom and Cheese Mix", ru: "Микс из грибов и сыров" },
      price: 38,
      desc: {
        he: "תערובת של פטריות יער, שיטאקה ושמפיניון מוקפצים בווק ברוטב אסייתי בציפוי גבינת פרמזן איטלקית וצ׳דר אמריקאי",
        en: "A mix of wild mushrooms, shiitake and button mushrooms stir-fried in a wok in Asian sauce, topped with Italian Parmesan and American cheddar",
        ru: "Лесные грибы, шиитаке и шампиньоны, обжаренные в воке в азиатском соусе; сверху — итальянский пармезан и американский чеддер",
      },
    },
    {
      id: "crown-fish-sashimi",
      cat: "starters",
      name: { he: "קראון FISH סשימי", en: "Crown Fish Sashimi", ru: "Сашими Crown Fish" },
      price: 54,
      desc: {
        he: "2 סלייסים של סשימי סלמון נורבגי ו-2 נתחי סשימי המאצ׳י יפני בציפוי קוויאר אדום וטוביקו ירוק",
        en: "2 slices of Norwegian salmon sashimi and 2 slices of Japanese hamachi (yellowtail) sashimi, topped with red caviar and green tobiko",
        ru: "2 ломтика сашими из норвежского лосося и 2 ломтика сашими из японского хамачи (желтохвоста); сверху — красная икра и зелёная тобико",
      },
    },
    {
      id: "shrimp-yakitori",
      cat: "starters",
      name: { he: "יקיטורי שרימפס", en: "Shrimp Yakitori", ru: "Якитори из креветок" },
      price: 32,
    },
    {
      id: "edamame",
      cat: "starters",
      name: { he: "אדממה", en: "Edamame", ru: "Эдамаме" },
      price: 19,
    },
    {
      id: "asian-pickles",
      cat: "starters",
      name: { he: "חמוצים אסייתיים", en: "Asian Pickles", ru: "Азиатские соленья" },
      price: 12,
    },

    {
      id: "halloumi-salad",
      cat: "salads",
      name: { he: "סלט חלומי", en: "Halloumi Salad", ru: "Салат с халуми" },
      price: 39,
      desc: {
        he: "גבינת חלומי צלויה, לבבות קיסר, מלפפון, עגבניות שרי ברוטב הדרים",
        en: "Grilled halloumi cheese, romaine hearts, cucumber and cherry tomatoes in a citrus dressing",
        ru: "Сыр халуми на гриле, сердцевина салата романо, огурец и помидоры черри в цитрусовой заправке",
      },
    },
    {
      id: "crispy-futo-tuna-salad",
      cat: "salads",
      name: { he: "סלט פוטו טונה קריספי", en: "Crispy Futo Tuna Salad", ru: "Салат «Футо» с тунцом в хрустящей нори" },
      price: 38,
      desc: {
        he: "עלי חסה טריים, עגבניות שרי, מלפפון, נבטים, בצל סגול, גליל טונה עטוף באצת פוטאמאקי קריספית",
        en: "Fresh lettuce leaves, cherry tomatoes, cucumber, sprouts, red onion and a tuna roll wrapped in crispy futomaki seaweed",
        ru: "Свежие листья салата, помидоры черри, огурец, ростки, красный лук и ролл футомаки с тунцом в хрустящей нори",
      },
    },
    {
      id: "avocado-slice-salad",
      cat: "salads",
      name: { he: "סלט אבוקדו סלייס", en: "Avocado Slice Salad", ru: "Салат «Авокадо слайс»" },
      price: 53,
      desc: {
        he: "קוביות אבוקדו, לבבות קיסר קצוצים, קוביות סלמון פרייד, עגבניות שרי, בזיליקום, רוקט ברוטב עדין ומתקתק",
        en: "Avocado cubes, chopped romaine hearts, fried salmon cubes, cherry tomatoes, basil and arugula in a delicate, slightly sweet dressing",
        ru: "Кубики авокадо, рубленая сердцевина салата романо, кубики жареного лосося, помидоры черри, базилик и руккола в нежной сладковатой заправке",
      },
    },

    {
      id: "beef-eggplant-rice",
      cat: "rice",
      name: { he: "מיקס בקר חציל אסייתי ואורז", en: "Beef and Asian Eggplant Mix with Rice", ru: "Говядина с баклажаном по-азиатски и рисом" },
      price: 66,
      desc: {
        he: "מיקס חצילים עם רצועות בקר, בצל ירוק, גזר, ברוטב שום ומיסו מוגש עם אורז מאודה בצד",
        en: "A mix of eggplant with strips of beef, green onion and carrot in a garlic-and-miso sauce, served with steamed rice on the side",
        ru: "Баклажаны с ломтиками говядины, зелёным луком и морковью в соусе из чеснока и мисо; рис на пару подаётся отдельно",
      },
    },
    {
      id: "salmon-tempura-rice",
      cat: "rice",
      name: { he: "סלמון טמפורה רייס", en: "Salmon Tempura Rice", ru: "Рис с лососем в темпуре" },
      price: 54,
      desc: {
        he: "אורז עגול מוקפץ עם קוביות סלמון בטמפורה, ירקות בתיבול אסייתי",
        en: "Stir-fried round-grain rice with cubes of salmon in tempura and vegetables with Asian seasoning",
        ru: "Круглозёрный рис, обжаренный с кубиками лосося в темпуре и овощами с азиатскими приправами",
      },
    },

    {
      id: "kids-salmon-maki",
      cat: "kids",
      name: { he: "מאקי סלמון ילדים", en: "Kids’ Salmon Maki", ru: "Детские маки с лососем" },
      price: 32,
      pieces: 6,
      desc: {
        he: "סושי עם סלמון בלבד ללא ירקות",
        en: "Sushi with salmon only, no vegetables",
        ru: "Суши только с лососем, без овощей",
      },
      choices: [
        {
          label: { he: "שתיה קלה", en: "Soft drink", ru: "Напиток" },
          options: { he: ["קולה", "ספרייט", "פאנטה", "פיוזטי"], en: ["Coke", "Sprite", "Fanta", "Fuze Tea"], ru: ["Кола", "Спрайт", "Фанта", "Fuze Tea"] },
        },
      ],
    },
    {
      id: "kids-cucumber-maki",
      cat: "kids",
      name: { he: "מאקי מלפפון ילדים", en: "Kids’ Cucumber Maki", ru: "Детские маки с огурцом" },
      price: 29,
      pieces: 6,
      desc: {
        he: "סושי עם מלפפון בלבד",
        en: "Sushi with cucumber only",
        ru: "Суши только с огурцом",
      },
      choices: [
        {
          label: { he: "שתיה קלה", en: "Soft drink", ru: "Напиток" },
          options: { he: ["קולה", "ספרייט", "פאנטה", "פיוזטי"], en: ["Coke", "Sprite", "Fanta", "Fuze Tea"], ru: ["Кола", "Спрайт", "Фанта", "Fuze Tea"] },
        },
      ],
    },
    {
      id: "kids-stir-fry",
      cat: "kids",
      name: { he: "מוקפץ ילדים", en: "Kids’ Stir-Fry", ru: "Детский вок" },
      price: 55,
      desc: {
        he: "עם עוף ומעט רוטב טריאקי מתקתק",
        en: "With chicken and a little sweet teriyaki sauce",
        ru: "С курицей и небольшим количеством сладковатого соуса терияки",
      },
      choices: [
        {
          label: { he: "שתיה קלה", en: "Soft drink", ru: "Напиток" },
          options: { he: ["קולה", "ספרייט", "פאנטה", "פיוזטי"], en: ["Coke", "Sprite", "Fanta", "Fuze Tea"], ru: ["Кола", "Спрайт", "Фанта", "Fuze Tea"] },
        },
      ],
    },

    {
      id: "crunchy-beef",
      cat: "wok",
      name: { he: "ביף קראנצ׳י", en: "Crunchy Beef", ru: "Биф кранчи" },
      price: 67,
      desc: {
        he: "אטריות ביצים, רצועות בקר, גבעולי ברוקולי, נבטים, רצועות גזר, בצל ירוק מוקפצים ברוטב חמוץ מתוק, בציפוי שבבי בטטה קריספיים ושבבי בוטן גרוס",
        en: "Egg noodles, strips of beef, broccoli stems, sprouts, carrot strips and green onion, stir-fried in sweet-and-sour sauce and topped with crispy sweet-potato flakes and crushed peanuts",
        ru: "Яичная лапша, ломтики говядины, стебли брокколи, ростки, морковь соломкой и зелёный лук, обжаренные в кисло-сладком соусе; сверху — хрустящая соломка из батата и дроблёный арахис",
      },
    },
    {
      id: "the-spicy-one",
      cat: "wok",
      name: { he: "החריפה", en: "The Spicy One", ru: "«Острая»" },
      price: 66,
      desc: {
        he: "אטריות ביצים, רצועות בקר, ביצה מקושקשת, פטריות שמפניון, תערובות פלפלים חריפים, בצל ירוק, מוקפצים ברוטב אסייתי חריף בציפוי פתיתי וואסבי",
        en: "Egg noodles, strips of beef, scrambled egg, button mushrooms, a mix of hot peppers and green onion, stir-fried in hot Asian sauce and topped with wasabi flakes",
        ru: "Яичная лапша, ломтики говядины, яйцо, шампиньоны, смесь острых перцев и зелёный лук, обжаренные в остром азиатском соусе; сверху — хлопья васаби",
      },
    },
    {
      id: "black-chicken-noodles",
      cat: "wok",
      name: { he: "בלאקצ׳יקן נודלס", en: "Black Chicken Noodles", ru: "Блэк чикен нудлс" },
      price: 65,
      desc: {
        he: "אטריות ביצים / אטריות חיטה שחורות, נתחי עוף, רצועות גזר, פטריות צלויות, בצל ירוק וסגול מוקפצים ברוטב אסייתי חמוץ מתוק",
        en: "Egg noodles or black wheat noodles, pieces of chicken, carrot strips, roasted mushrooms, green and red onion, stir-fried in a sweet-and-sour Asian sauce",
        ru: "Яичная или чёрная пшеничная лапша, кусочки курицы, морковь соломкой, запечённые грибы, зелёный и красный лук, обжаренные в кисло-сладком азиатском соусе",
      },
      choices: [
        {
          label: { he: "אטריות", en: "Noodles", ru: "Лапша" },
          options: { he: ["אטריות ביצים", "אטריות חיטה שחורות"], en: ["Egg noodles", "Black wheat noodles"], ru: ["Яичная", "Чёрная пшеничная"] },
        },
      ],
    },
    {
      id: "spring-chicken",
      cat: "wok",
      name: { he: "מוקפץ ספרינג צ׳קאן", en: "Spring Chicken Stir-Fry", ru: "Вок «Спринг чикен»" },
      price: 71,
      desc: {
        he: "אטריות סלק עבודת יד במקום / אטריות ביצים, נתחי פרגית עסיסית, רצועות גזר, ראשי ברוקולי, פטריות, בצל ירוק בציפוי בטטה קריספית ושבבי בוטנים קלויים",
        en: "Beetroot noodles handmade in house or egg noodles, juicy pieces of chicken thigh, carrot strips, broccoli florets, mushrooms and green onion, topped with crispy sweet potato and roasted peanut flakes",
        ru: "Домашняя свекольная лапша ручной работы или яичная лапша, сочные кусочки куриного бедра, морковь соломкой, соцветия брокколи, грибы и зелёный лук; сверху — хрустящий батат и дроблёный жареный арахис",
      },
      choices: [
        {
          label: { he: "אטריות", en: "Noodles", ru: "Лапша" },
          options: { he: ["אטריות סלק", "אטריות ביצים"], en: ["Beetroot noodles", "Egg noodles"], ru: ["Свекольная", "Яичная"] },
        },
      ],
    },
    {
      id: "goose-liver-stir-fry",
      cat: "wok",
      name: { he: "מוקפץ כבד אווז", en: "Goose Liver Stir-Fry", ru: "Вок с гусиной печенью" },
      price: 84,
      desc: {
        he: "120G קוביות כבד אווז לפני צלייה, אטריות ביצים, נבטים סיניים, פטריות, בצל סגול, בצל ירוק מוקפצים ברוטב סילאן שזיפים",
        en: "120 g of goose-liver cubes (weight before roasting), egg noodles, Chinese sprouts, mushrooms, red onion and green onion, stir-fried in a date-syrup and plum sauce",
        ru: "120 г гусиной печени кубиками (вес в сыром виде), яичная лапша, ростки маша, грибы, красный и зелёный лук, обжаренные в соусе из финикового сиропа (силана) и слив",
      },
    },
    {
      id: "seafood-stir-fry",
      cat: "wok",
      name: { he: "מוקפץ פירות ים", en: "Seafood Stir-Fry", ru: "Вок с морепродуктами" },
      price: 79,
      desc: {
        he: "אטריות ביצים / תרד נעשות במקום, שרימפס טמפורה, ביצה מקושקשת, שרימפס טייגר, ראשי קלמארי, מולים, רצועות גזר, נבטים, בציפוי יקיטורי שרימפס ג׳מבו ורוזמרין",
        en: "Egg or spinach noodles made in house, shrimp tempura, scrambled egg, tiger shrimp, calamari heads, mussels, carrot strips and sprouts, topped with jumbo-shrimp yakitori and rosemary",
        ru: "Домашняя яичная или шпинатная лапша, креветки в темпуре, яйцо, тигровые креветки, щупальца кальмара, мидии, морковь соломкой и ростки; сверху — якитори из креветок джамбо и розмарин",
      },
      choices: [
        {
          label: { he: "אטריות", en: "Noodles", ru: "Лапша" },
          options: { he: ["אטריות ביצים", "אטריות תרד"], en: ["Egg noodles", "Spinach noodles"], ru: ["Яичная", "Шпинатная"] },
        },
      ],
    },
    {
      id: "salmon-niupan",
      cat: "wok",
      name: { he: "סלמון וניופן", en: "Salmon and Niupan", ru: "Лосось и ньюпан" },
      price: 66,
      desc: {
        he: "אטריות ניופאן, קוביות סלמון אסייתיות, בצל סגול, בצל ירוק, פטריות, נבטים מוקפצים ברוטב אסייתי",
        en: "Niupan noodles, Asian-style salmon cubes, red onion, green onion, mushrooms and sprouts, stir-fried in Asian sauce",
        ru: "Лапша ньюпан, кубики лосося по-азиатски, красный и зелёный лук, грибы и ростки, обжаренные в азиатском соусе",
      },
    },
    {
      id: "star-lion-beef",
      cat: "wok",
      name: { he: "שבבי סטאר ליון ובקר", en: "Star Lion Rice Flakes with Beef", ru: "Рисовая лапша Star Lion с говядиной" },
      price: 60,
      desc: {
        he: "שבבי אורז, רצועות בקר, גבעולי ברוקולי, פטריות, בצל ירוק, רצועות גזר, נבטים מוקפצים ברוטב שזיפים וסויה פטריות בציפוי שבבי בטטה קריספיים",
        en: "Rice flakes, strips of beef, broccoli stems, mushrooms, green onion, carrot strips and sprouts, stir-fried in plum sauce and mushroom soy sauce and topped with crispy sweet-potato flakes",
        ru: "Широкая рисовая лапша, ломтики говядины, стебли брокколи, грибы, зелёный лук, морковь соломкой и ростки, обжаренные в сливовом соусе и грибном соевом соусе; сверху — хрустящая соломка из батата",
      },
    },
    {
      id: "pad-thai-shrimps",
      cat: "wok",
      name: { he: "פאד תאי שרימפס", en: "Shrimp Pad Thai", ru: "Пад тай с креветками" },
      price: 69,
      desc: {
        he: "שרימפס, אטריות אורז, רצועות גזר, נבטים סיניים, בצל סגול, בצל ירוק מוקפצים ברוטב אסיאתי מתקתק",
        en: "Shrimp, rice noodles, carrot strips, Chinese sprouts, red onion and green onion, stir-fried in a slightly sweet Asian sauce",
        ru: "Креветки, рисовая лапша, морковь соломкой, ростки маша, красный и зелёный лук, обжаренные в сладковатом азиатском соусе",
      },
    },
    {
      id: "pad-thai-veggie",
      cat: "wok",
      name: { he: "פאד תאי צמחוני", en: "Vegetarian Pad Thai", ru: "Вегетарианский пад тай" },
      price: 49,
      desc: {
        he: "אטריות אורז, קוביות טופו, רצועות גזר, בצל ירוק, שבבי בטטה קריספיים ושבבי בוטן גרוס",
        en: "Rice noodles, tofu cubes, carrot strips, green onion, crispy sweet-potato flakes and crushed peanuts",
        ru: "Рисовая лапша, кубики тофу, морковь соломкой, зелёный лук, хрустящая соломка из батата и дроблёный арахис",
      },
    },
  ],
};
