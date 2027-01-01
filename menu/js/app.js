(function () {
  'use strict';

  var CFG = window.ONE_MENU_CONFIG || {};
  var MENU = window.ONE_MENU || { categories: [], dishes: [] };

  var LANG_INFO = {
    he: { dir: 'rtl', short: 'עב', name: 'עברית' },
    en: { dir: 'ltr', short: 'EN', name: 'English' },
    ru: { dir: 'ltr', short: 'RU', name: 'Русский' }
  };
  var LANGS = (CFG.languages || ['he']).filter(function (l) { return LANG_INFO[l]; });
  if (!LANGS.length) LANGS = ['he'];
  var DEFAULT_LANG = LANGS[0];
  var CUR = CFG.currency || '₪';
  var LIST_ON = CFG.myList !== false;
  var IDLE = Math.max(0, +CFG.idleSeconds || 0);
  var IDLE_WARN = Math.min(Math.max(20, +CFG.idleWarnSeconds || 20), IDLE ? Math.max(5, IDLE - 5) : 20);
  var REFRESH_MS = Math.max(0, +CFG.refreshHours || 0) * 3600 * 1000;
  var LOADED_AT = Date.now();
  function media(q) { return !!(window.matchMedia && window.matchMedia(q).matches); }
  var OS_REDUCED = media('(prefers-reduced-motion: reduce)');
  var OS_CONTRAST = media('(prefers-contrast: more)');
  var REDUCED = OS_REDUCED;
  var KIOSK = window.navigator.standalone === true || media('(display-mode: standalone)');
  var SCREEN_MIN = window.screen ? Math.min(window.screen.width || 0, window.screen.height || 0) : 0;
  var GUEST_PHONE = !KIOSK && SCREEN_MIN > 0 && SCREEN_MIN < 600;

  var T = {
    he: {
      coverCta: 'געו במסך לצפייה בתפריט',
      myList: 'הרשימה שלי',
      listSub: 'סמנו מנות שמצאו חן בעיניכם והציגו את הרשימה למלצר/ית',
      listEmpty: 'הרשימה עדיין ריקה',
      listEmptyHint: 'הקישו על + ליד מנה כדי להוסיף אותה',
      listNote: 'זו אינה הזמנה. הציגו את הרשימה למלצר/ית בעת ההזמנה.',
      total: 'סה״כ', clear: 'ניקוי הרשימה',
      add: 'הוספה לרשימה שלי', inList: 'ברשימה שלי',
      added: 'נוסף לרשימה שלכם', cleared: 'הרשימה נוקתה',
      choice: 'לבחירתכם', pcs: 'יח׳', spicy: 'פיקנטי',
      close: 'סגירה', prev: 'המנה הקודמת', next: 'המנה הבאה',
      toTop: 'חזרה לראש התפריט', wish: 'בתיאבון!',
      idleTitle: 'עדיין כאן?', idleText: 'התפריט יחזור למסך הפתיחה בעוד מספר שניות', idleStay: 'ממשיכים לעיין',
      resetTitle: 'לחזור למסך הפתיחה?', resetText: 'הרשימה שלכם תימחק.', resetYes: 'כן, לחזור', resetNo: 'להישאר בתפריט',
      addAria: 'הוספה לרשימה', home: 'חזרה למסך הפתיחה', photo: 'תמונה',
      a11y: 'נגישות', a11yTitle: 'התאמות נגישות', textSize: 'גודל טקסט', sizes: ['רגיל', 'גדול', 'גדול מאוד'],
      contrast: 'ניגודיות גבוהה', still: 'עצירת אנימציות', zoomHint: 'אפשר להגדיל את התצוגה גם בתנועת צביטה (זום).',
      a11yReset: 'איפוס ההתאמות', statement: 'הצהרת נגישות', back: 'חזרה',
      navLabel: 'קטגוריות התפריט', langLabel: 'שפה', less: 'הפחתה', more: 'הוספה', qty: 'כמות',
      inListN: '{n} ברשימה', dishOf: 'מנה {i} מתוך {n}', title: 'one סושי בר – התפריט'
    },
    en: {
      coverCta: 'Touch to view the menu',
      myList: 'My list',
      listSub: 'Mark the dishes you like and show the list to your waiter',
      listEmpty: 'Your list is empty',
      listEmptyHint: 'Tap + next to a dish to add it',
      listNote: 'This is not an order. Please show the list to your waiter when ordering.',
      total: 'Total', clear: 'Clear the list',
      add: 'Add to my list', inList: 'In my list',
      added: 'Added to your list', cleared: 'List cleared',
      choice: 'Your choice', pcs: 'pcs', spicy: 'Mildly spicy',
      close: 'Close', prev: 'Previous dish', next: 'Next dish',
      toTop: 'Back to top', wish: 'Bon appétit!',
      idleTitle: 'Still there?', idleText: 'The menu will return to the start screen in a few seconds', idleStay: 'Keep browsing',
      resetTitle: 'Back to the start screen?', resetText: 'Your list will be cleared.', resetYes: 'Yes, start over', resetNo: 'Stay in the menu',
      addAria: 'Add to my list', home: 'Back to the start screen', photo: 'Photo',
      a11y: 'Accessibility', a11yTitle: 'Accessibility options', textSize: 'Text size', sizes: ['Normal', 'Large', 'Larger'],
      contrast: 'High contrast', still: 'Stop animations', zoomHint: 'You can also enlarge the view by pinching (zoom).',
      a11yReset: 'Reset the options', statement: 'Accessibility statement', back: 'Back',
      navLabel: 'Menu sections', langLabel: 'Language', less: 'One less', more: 'One more', qty: 'Quantity',
      inListN: '{n} in my list', dishOf: 'Dish {i} of {n}', title: 'one sushi bar – Menu'
    },
    ru: {
      coverCta: 'Коснитесь экрана, чтобы открыть меню',
      myList: 'Мой список',
      listSub: 'Отмечайте понравившиеся блюда и покажите список официанту',
      listEmpty: 'Список пока пуст',
      listEmptyHint: 'Нажмите + рядом с блюдом, чтобы добавить его',
      listNote: 'Это не заказ. Покажите список официанту при заказе.',
      total: 'Итого', clear: 'Очистить список',
      add: 'Добавить в мой список', inList: 'В моём списке',
      added: 'Добавлено в ваш список', cleared: 'Список очищен',
      choice: 'На ваш выбор', pcs: 'шт.', spicy: 'Пикантное',
      close: 'Закрыть', prev: 'Предыдущее блюдо', next: 'Следующее блюдо',
      toTop: 'К началу меню', wish: 'Приятного аппетита!',
      idleTitle: 'Вы ещё здесь?', idleText: 'Через несколько секунд меню вернётся на стартовый экран', idleStay: 'Продолжить просмотр',
      resetTitle: 'Вернуться на стартовый экран?', resetText: 'Ваш список будет очищен.', resetYes: 'Да, начать заново', resetNo: 'Остаться в меню',
      addAria: 'Добавить в список', home: 'На стартовый экран', photo: 'Фото',
      a11y: 'Доступность', a11yTitle: 'Настройки доступности', textSize: 'Размер текста', sizes: ['Обычный', 'Крупный', 'Очень крупный'],
      contrast: 'Высокая контрастность', still: 'Остановить анимацию', zoomHint: 'Экран можно увеличить и двумя пальцами (зум).',
      a11yReset: 'Сбросить настройки', statement: 'Заявление о доступности', back: 'Назад',
      navLabel: 'Разделы меню', langLabel: 'Язык', less: 'На одну меньше', more: 'Ещё одну', qty: 'Количество',
      inListN: 'в списке: {n}', dishOf: 'Блюдо {i} из {n}', title: 'one sushi bar – Меню'
    }
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id) { return '<svg aria-hidden="true" focusable="false"><use href="#' + id + '" xlink:href="#' + id + '"/></svg>'; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function closest(el, sel) {
    while (el && el.nodeType === 1) {
      if ((el.matches || el.webkitMatchesSelector).call(el, sel)) return el;
      el = el.parentNode;
    }
    return null;
  }

  var lang = DEFAULT_LANG;
  var t = T[lang];
  function L(o) {
    if (o == null) return '';
    if (typeof o === 'string' || o instanceof Array) return o;
    if (o[lang] != null && o[lang] !== '') return o[lang];
    return o.he != null ? o.he : '';
  }
  function priceHTML(n) {
    var num = '<b>' + esc(n) + '</b>', sym = '<i>' + esc(CUR) + '</i>';
    return '<span class="price">' + (lang === 'ru' ? num + sym : sym + num) + '</span>';
  }

  var cats = [];
  var dishes = [];
  var byId = {};
  (function prepare() {
    var known = {};
    (MENU.categories || []).forEach(function (c) { known[c.id] = true; });
    var all = (MENU.categories || []).slice();
    var orphans = (MENU.dishes || []).filter(function (d) { return !known[d.cat]; });
    if (orphans.length) all.push({ id: '_more', kanji: '品', title: { he: 'עוד', en: 'More', ru: 'Ещё' }, _orphans: orphans });
    var n = 0;
    all.forEach(function (c) {
      c.items = c._orphans || (MENU.dishes || []).filter(function (d) { return d.cat === c.id; });
      if (!c.items.length) return;
      cats.push(c);
      c.items.forEach(function (d) {
        d._no = ++n;
        d._cat = c;
        d._i = dishes.length;
        d._photos = (d.photos || []).map(function (p) {
          if (typeof p === 'string') p = { src: p };
          var isFile = /\.(jpe?g|png|webp|avif)$/i.test(p.src);
          var base = isFile || p.src.indexOf('/') >= 0 ? '' : 'assets/dishes/';
          return {
            full: base + p.src + (isFile ? '' : '.jpg'),
            thumb: p.card ? base + p.card + (/\.\w+$/.test(p.card) ? '' : '.jpg') : (isFile ? base + p.src : base + p.src + '-card.jpg'),
            ar: p.w && p.h ? p.w / p.h : 4 / 3
          };
        });
        dishes.push(d);
        byId[d.id] = d;
      });
    });
  })();

  var list = {};
  var view = 'cover';
  var detailOpen = false, detailIndex = 0, pagerLang = null;
  var drawerOpen = false;
  var lastActive = Date.now();

  var app = $('app'), cover = $('cover'), main = $('main'), nav = $('nav'), sections = $('sections');
  var detail = $('detail'), pager = $('pager'), drawer = $('drawer'), scrim = $('scrim');
  var idleBox = $('idle'), confirmBox = $('confirm'), toastEl = $('toast');
  var shell = $('shell'), a11yBox = $('a11y'), a11yOpen = false;

  function topLayer() {
    if (idleShown) return idleBox;
    if (confirmShown) return confirmBox;
    if (a11yOpen) return a11yBox;
    if (view === 'cover') return cover;
    if (drawerOpen) return drawer;
    if (detailOpen) return detail;
    return shell;
  }
  function syncLayers() {
    var top = topLayer();
    [cover, shell, detail, drawer, a11yBox, confirmBox, idleBox].forEach(function (el) {
      if (!el) return;
      var on = el === top;
      if ('inert' in el) el.inert = !on;
      el.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
  }
  function focusOn(el) {
    if (!el) return;
    try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) { } }
  }
  function reachable(el) {
    return !!el && document.documentElement.contains(el) && !closest(el, '[inert], [aria-hidden="true"]') &&
      getComputedStyle(el).visibility !== 'hidden' && el.getClientRects().length > 0;
  }
  var returnTo = {};
  function remember(key) { var a = document.activeElement; returnTo[key] = a && a !== document.body ? a : null; }
  function focusBack(key, fallback) {
    var el = returnTo[key];
    returnTo[key] = null;
    if (!reachable(el)) el = fallback;
    if (reachable(el)) focusOn(el);
  }
  function focusables(root) {
    return Array.prototype.filter.call(root.querySelectorAll('button, [href], [tabindex]'), function (el) {
      return !el.disabled && el.tabIndex >= 0 && reachable(el);
    });
  }
  function trapTab(e) {
    var top = topLayer();
    if (top === shell || top === cover) return;
    var f = focusables(top), a = document.activeElement;
    if (!f.length) { e.preventDefault(); return; }
    if (!top.contains(a) || a === top) { e.preventDefault(); focusOn(e.shiftKey ? f[f.length - 1] : f[0]); }
    else if (e.shiftKey && a === f[0]) { e.preventDefault(); focusOn(f[f.length - 1]); }
    else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); focusOn(f[0]); }
  }
  var announceTimer = 0;
  function announce(msg) {
    var box = $('announce');
    if (!box) return;
    box.textContent = '';
    clearTimeout(announceTimer);
    announceTimer = setTimeout(function () { box.textContent = msg; }, 60);
  }
  function focusKey() {
    var a = document.activeElement;
    if (!a || a === document.body || !a.getAttribute) return null;
    var box = closest(a, '.page__actions, .li, .card, #a11y-body');
    if (!box) return null;
    return { box: box, id: box.getAttribute('data-id'), act: a.getAttribute('data-act'), ax: a.getAttribute('data-a11y'), v: a.getAttribute('data-v'),
      drawer: !!closest(a, '#drawer'), page: !!closest(a, '.page__actions') };
  }
  function refocus(k) {
    if (!k) return;
    if (reachable(document.activeElement) && document.activeElement !== document.body) return;
    var box = k.box, el = null;
    if (!document.documentElement.contains(box)) {
      if (k.drawer) box = drawer.querySelector('.li[data-id="' + k.id + '"]') || drawer;
      else if (k.page) box = pager.querySelector('.page.is-current .page__actions');
      else if (k.id) box = sections.querySelector('.card[data-id="' + k.id + '"]');
    }
    if (!box) return;
    if (k.ax) el = box.querySelector('[data-a11y="' + k.ax + '"]' + (k.v !== null ? '[data-v="' + k.v + '"]' : ''));
    if (!el && k.act) el = box.querySelector('[data-act="' + k.act + '"]');
    if (!el) el = box.querySelector('[data-act="add"], [data-act], button');
    if (reachable(el)) focusOn(el);
  }

  function langButtons(full) {
    if (LANGS.length < 2) return '';
    return LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" lang="' + l + '"' + (l === lang ? ' class="is-active" aria-pressed="true"' : ' aria-pressed="false"') + '>' +
        esc(full ? LANG_INFO[l].name : LANG_INFO[l].short) + '</button>';
    }).join('');
  }

  function renderChrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = LANG_INFO[lang].dir;
    $('cover-cta-text').textContent = t.coverCta;
    $('cover-langs').innerHTML = langButtons(true);
    $('langs').innerHTML = langButtons(false);
    $('logo-btn').setAttribute('aria-label', t.home);
    $('list-btn-label').textContent = t.myList;
    $('list-btn').hidden = !LIST_ON;
    $('drawer-title').textContent = t.myList;
    $('drawer-sub').textContent = t.listSub;
    $('drawer-close').setAttribute('aria-label', t.close);
    $('detail-close').setAttribute('aria-label', t.close);
    $('detail-prev').setAttribute('aria-label', t.prev);
    $('detail-next').setAttribute('aria-label', t.next);
    $('idle-title').textContent = t.idleTitle;
    $('idle-text').textContent = t.idleText;
    $('idle-stay').textContent = t.idleStay;
    $('confirm-title').textContent = t.resetTitle;
    $('confirm-text').textContent = t.resetText;
    $('confirm-yes').textContent = t.resetYes;
    $('confirm-no').textContent = t.resetNo;
    document.title = t.title;
    nav.setAttribute('aria-label', t.navLabel);
    $('cover-langs').setAttribute('aria-label', t.langLabel);
    $('langs').setAttribute('aria-label', t.langLabel);
    if ($('cover-a11y-label')) $('cover-a11y-label').textContent = t.a11y;
    ['a11y-btn', 'detail-a11y'].forEach(function (id) { if ($(id)) $(id).setAttribute('aria-label', t.a11y); });
    if ($('a11y-close')) $('a11y-close').setAttribute('aria-label', t.close);
    renderA11y();
  }

  function enTitle(c) { return c.title && c.title.en && lang !== 'en' ? c.title.en : ''; }

  function renderNav() {
    var html = '<span class="nav__marker" aria-hidden="true"></span>';
    cats.forEach(function (c, i) {
      var sub = enTitle(c);
      if (i && c.group !== cats[i - 1].group) html += '<i class="nav__sep" aria-hidden="true"></i>';
      html += '<button class="nav__item" type="button" data-cat="' + esc(c.id) + '">' +
        '<span class="nav__label">' + esc(L(c.title)) + '</span>' +
        (sub ? '<span class="nav__sub" lang="en">' + esc(sub) + '</span>' : '') + '</button>';
    });
    nav.innerHTML = html;
    $('rail').classList.toggle('rail--many', cats.length > 7);
  }

  var ART_THREADS = [
    'M-10 236C90 252 150 66 262 74S372 26 410 44',
    'M-10 70C80 40 170 250 280 228S380 150 410 170',
    'M-10 150C70 60 190 40 250 120S350 270 410 240'
  ];
  function artHTML(d) {
    var k = d._cat.mark || (d._cat.kanji || '品').charAt(0), v = d._no % 3;
    return '<div class="art art--' + v + '"><svg class="art__thread" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="' + ART_THREADS[v] + '"/></svg>' +
      '<span class="art__sun"></span><span class="art__kanji" lang="ja" aria-hidden="true">' + esc(k) + '</span>' +
      '<svg class="art__b art__b--1" aria-hidden="true"><use href="#i-sakura" xlink:href="#i-sakura"/></svg>' +
      '<svg class="art__b art__b--2" aria-hidden="true"><use href="#i-sakura" xlink:href="#i-sakura"/></svg></div>';
  }

  function piecesOf(d) { return d.pieces != null ? d.pieces : d._cat.pieces; }

  function tagsHTML(d) {
    var out = '', n = piecesOf(d);
    (d.tags || []).forEach(function (tag) {
      if (tag === 'spicy') out += '<span class="tag tag--spicy">' + icon('i-chili') + esc(t.spicy) + '</span>';
    });
    if (n) out += '<span class="tag">' + esc(n) + ' ' + esc(t.pcs) + '</span>';
    return out;
  }

  function addLabel(d) {
    var q = list[d.id] || 0, name = L(d.name);
    return q ? name + ': ' + t.inListN.replace('{n}', q) + '. ' + t.more : t.addAria + ': ' + name;
  }
  function addBtnHTML(d) {
    if (!LIST_ON) return '';
    var q = list[d.id] || 0;
    return '<button class="card__add' + (q ? ' is-on' : '') + '" type="button" data-act="add" data-id="' + esc(d.id) + '" aria-label="' + esc(addLabel(d)) + '">' +
      (q ? q : icon('i-plus')) + '</button>';
  }

  function cardHTML(d, plain) {
    var p = d._photos[0], media;
    if (plain) {
      media = p ? '<div class="card__thumb"><img src="' + esc(p.thumb) + '" data-fallback="' + esc(p.full) + '" alt="" decoding="async" draggable="false"></div>' : '';
    } else if (p) {
      media = '<div class="card__media"><img src="' + esc(p.thumb) + '" data-fallback="' + esc(p.full) + '" alt="" decoding="async" draggable="false">' +
        (d._photos.length > 1 ? '<span class="card__shots">' + icon('i-photos') + d._photos.length + '</span>' : '') +
        addBtnHTML(d) + '</div>';
    } else {
      media = '<div class="card__media card__media--art">' + artHTML(d) + addBtnHTML(d) + '</div>';
    }
    var desc = L(d.desc), descHTML;
    if (desc instanceof Array) descHTML = desc.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    else descHTML = esc(desc);
    var tags = tagsHTML(d);
    return '<article class="card' + (plain ? ' card--text' : '') + '" data-id="' + esc(d.id) + '">' +
      '<div class="card__body"><div class="card__head">' +
        '<span class="card__no" aria-hidden="true">' + pad2(d._no) + '</span>' +
        '<h3 class="card__name"><button class="card__open" type="button">' + esc(L(d.name)) + '</button></h3>' +
        '<span class="card__price">' + priceHTML(d.price) + '</span>' + (plain ? addBtnHTML(d) : '') + '</div>' +
        (descHTML ? '<p class="card__desc">' + descHTML + '</p>' : '') +
        (tags ? '<div class="card__tags">' + tags + '</div>' : '') +
      '</div>' + media + '</article>';
  }

  function renderSections() {
    var html = '';
    cats.forEach(function (c) {
      var sub = enTitle(c), first = c.items[0]._no, last = c.items[c.items.length - 1]._no;
      var range = pad2(first) + (last !== first ? ' — ' + pad2(last) : '');
      var note = L(c.note);
      var plain = c.items.filter(function (d) { return !d._photos.length; }).length > 1;
      html += '<section class="sec" id="sec-' + esc(c.id) + '" data-cat="' + esc(c.id) + '">' +
        '<header class="sec__head">' +
          (c.kanji ? '<span class="sec__jp" lang="ja" aria-hidden="true">' + esc(c.kanji) + '</span>' : '') +
          '<div class="sec__titles"><div class="sec__line"><h2 class="sec__title">' + esc(L(c.title)) + '</h2></div>' +
            '<div class="sec__sub" aria-hidden="true">' + (sub ? esc(sub) + '<i></i>' : '') + '<b>' + range + '</b></div></div>' +
          '<i class="sec__rule" aria-hidden="true"></i>' +
          '<svg class="sec__flower" aria-hidden="true"><use href="#i-sakura" xlink:href="#i-sakura"/></svg>' +
        '</header>' + (note ? '<p class="sec__note">' + esc(note) + '</p>' : '') +
        '<div class="grid' + (plain ? ' grid--text' : c.items.length === 1 ? ' grid--solo' : '') + '">' +
          c.items.map(function (d) { return cardHTML(d, plain); }).join('') + '</div></section>';
    });
    sections.innerHTML = html;
    each(sections.querySelectorAll('.card__media img, .card__thumb img'), watchImage);
    observeReveal();
  }

  function renderFoot() {
    var notes = CFG.notes || {}, lines = [];
    ['allergens', 'allergy', 'substitutions', 'photos', 'prices'].forEach(function (k) { var s = L(notes[k]); if (s) lines.push(esc(s)); });
    $('foot').innerHTML =
      '<div class="foot__art" aria-hidden="true"><img src="assets/art/cover.jpg" width="1728" height="768" alt="" loading="lazy" draggable="false"></div>' +
      '<p class="foot__wish">' + esc(t.wish) + '</p>' +
      '<p class="foot__jp" lang="ja" aria-hidden="true">いただきます</p>' +
      (lines.length ? '<p class="foot__notes">' + lines.join('<br>') + '</p>' : '') +
      '<div class="foot__btns"><button class="btn btn--line foot__top" type="button" data-act="top">' + icon('i-top') + '<span>' + esc(t.toTop) + '</span></button>' +
      '<button class="foot__a11y" type="button" data-a11y="statement-open">' + icon('i-a11y') + '<span>' + esc(t.statement) + '</span></button></div>';
  }

  function settle(box, img) {
    if (!box || !box.classList || !(box.classList.contains('card__media') || box.classList.contains('frame'))) return;
    clearTimeout(box._plain);
    box._plain = setTimeout(function () { if (img.classList.contains('is-loaded')) box.classList.add('is-plain'); }, 900);
  }
  function unsettle(box) {
    if (!box) return;
    clearTimeout(box._plain);
    box.classList.remove('is-plain');
  }

  function watchImage(img) {
    function ok() { img.classList.add('is-loaded'); settle(img.parentNode, img); }
    function fail() {
      var fb = img.getAttribute('data-fallback');
      if (fb && img.getAttribute('src') !== fb) { img.removeAttribute('data-fallback'); img.src = fb; }
      else ok();
    }
    if (img.complete && img.naturalWidth) ok();
    else { img.addEventListener('load', ok); img.addEventListener('error', fail); }
  }

  var pendingReveal = [];
  function observeReveal() {
    pendingReveal = Array.prototype.slice.call(sections.querySelectorAll('.sec, .card'));
    if (REDUCED) { pendingReveal.forEach(function (el) { el.classList.add('is-in'); }); pendingReveal = []; }
    revealCheck();
  }
  function revealCheck() {
    if (!pendingReveal.length || view !== 'menu') return;
    var mr = main.getBoundingClientRect(), limit = mr.bottom - mr.height * .05, k = 0;
    pendingReveal = pendingReveal.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top > limit) return true;
      if (r.bottom >= mr.top - 200 && el.classList.contains('card')) {
        el.style.setProperty('--d', (k++ % 6) * 70 + 'ms');
      }
      el.classList.add('is-in');
      return false;
    });
  }
  function replayReveal() {
    each(sections.querySelectorAll('.is-in'), function (el) { el.classList.remove('is-in'); });
    pendingReveal = Array.prototype.slice.call(sections.querySelectorAll('.sec, .card'));
    if (REDUCED) { pendingReveal.forEach(function (el) { el.classList.add('is-in'); }); pendingReveal = []; }
  }

  var activeCat = null, spyLock = 0, animSeq = 0;

  function animateScroll(el, prop, to, dur, done) {
    var from = el[prop], id = ++animSeq, start = null;
    el._anim = id;
    if (REDUCED || Math.abs(to - from) < 2) { el[prop] = to; el._anim = 0; if (done) done(); return; }
    function step(now) {
      if (el._anim !== id) return;
      if (start === null) start = now;
      var k = Math.min(1, (now - start) / dur);
      var e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      el[prop] = from + (to - from) * e;
      if (k < 1) requestAnimationFrame(step);
      else { el._anim = 0; if (done) done(); }
    }
    requestAnimationFrame(step);
  }

  function secTop(sec) {
    return sec.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop;
  }

  function setActiveNav(id) {
    if (!id) return;
    var changed = id !== activeCat;
    activeCat = id;
    var marker = nav.querySelector('.nav__marker'), nr = nav.getBoundingClientRect();
    each(nav.querySelectorAll('.nav__item'), function (b) {
      var on = b.getAttribute('data-cat') === id;
      b.classList.toggle('is-active', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      if (on && marker) {
        var r = b.getBoundingClientRect();
        var inset = Math.round(r.height * .2);
        marker.style.setProperty('--y', (r.top - nr.top + nav.scrollTop + inset) + 'px');
        marker.style.setProperty('--h', (r.height - inset * 2) + 'px');
        marker.style.setProperty('--x', (r.left - nr.left + nav.scrollLeft + 10) + 'px');
        marker.style.setProperty('--w', (r.width - 20) + 'px');
        marker.style.setProperty('--b', (r.bottom - nr.top + nav.scrollTop - 2) + 'px');
        if (changed && nav.scrollWidth > nav.clientWidth + 4) {
          var mid = r.left + r.width / 2 - (nr.left + nr.width / 2);
          nav.scrollLeft += mid;
        }
        var last = nav.querySelector('.nav__item:last-child');
        if (last.offsetTop + last.offsetHeight <= nav.clientHeight + 4) { if (nav.scrollTop) nav.scrollTop = 0; }
        else if (changed) nav.scrollTop += r.top + r.height / 2 - (nr.top + nr.height / 2);
      }
    });
  }

  function updateSpy() {
    if (spyLock || !cats.length) return;
    var top = main.scrollTop, h = main.clientHeight, id = cats[0].id, head = null;
    each(sections.querySelectorAll('.sec'), function (s) {
      var y = secTop(s), c = s.getAttribute('data-cat');
      if (y <= top + h * .38) id = c;
      if (!head && y >= top - 4 && y <= top + h * .2) head = c;
    });
    setActiveNav(head || id);
  }

  function goToSection(id) {
    var sec = $('sec-' + id);
    if (!sec) return;
    var top = id === cats[0].id ? 0 : Math.max(0, secTop(sec) - 18);
    top = Math.min(top, main.scrollHeight - main.clientHeight);
    spyLock++;
    setActiveNav(id);
    animateScroll(main, 'scrollTop', top, 760, function () { spyLock = Math.max(0, spyLock - 1); });
    setTimeout(function () { spyLock = 0; }, 1200);
  }

  function listCount() { var n = 0; for (var k in list) n += list[k]; return n; }
  function listTotal() { var s = 0; for (var k in list) if (byId[k]) s += byId[k].price * list[k]; return s; }

  function actionsHTML(d) {
    if (!LIST_ON) return '';
    var q = list[d.id] || 0;
    if (!q) {
      return '<button class="btn btn--gold" type="button" data-act="add" data-id="' + esc(d.id) + '">' + icon('i-plus') + '<span>' + esc(t.add) + '</span></button>';
    }
    return stepperHTML(d, q) +
      '<button class="page__inlist" type="button" data-act="list">' + icon('i-check') + '<span>' + esc(t.inList) + '</span></button>';
  }
  function stepperHTML(d, q) {
    var name = L(d.name), id = esc(d.id);
    return '<div class="stepper" role="group" aria-label="' + esc(t.qty + ': ' + name) + '">' +
      '<button type="button" data-act="dec" data-id="' + id + '" aria-label="' + esc(t.less + ': ' + name) + '">' + icon('i-minus') + '</button>' +
      '<b>' + q + '</b>' +
      '<button type="button" data-act="add" data-id="' + id + '" aria-label="' + esc(t.more + ': ' + name) + '">' + icon('i-plus') + '</button></div>';
  }

  function renderDrawer() {
    var ids = Object.keys(list).filter(function (k) { return byId[k]; });
    ids.sort(function (a, b) { return byId[a]._i - byId[b]._i; });
    var body = $('drawer-body'), foot = $('drawer-foot');
    if (!ids.length) {
      body.innerHTML = '<div class="drawer__empty"><svg aria-hidden="true"><use href="#i-sakura" xlink:href="#i-sakura"/></svg>' +
        '<p>' + esc(t.listEmpty) + '</p><p>' + esc(t.listEmptyHint) + '</p></div>';
      foot.hidden = true;
      return;
    }
    body.innerHTML = ids.map(function (id) {
      var d = byId[id], p = d._photos[0];
      return '<div class="li" data-id="' + esc(id) + '">' +
        '<button class="li__pic" type="button" data-act="open" data-id="' + esc(id) + '" tabindex="-1" aria-hidden="true">' +
          (p ? '<img src="' + esc(p.thumb) + '" alt="" draggable="false">' : '<span class="art__kanji" lang="ja">' + esc(d._cat.mark || (d._cat.kanji || '品').charAt(0)) + '</span>') + '</button>' +
        '<button class="li__txt" type="button" data-act="open" data-id="' + esc(id) + '">' +
          '<div class="li__name">' + esc(L(d.name)) + '</div><div class="li__price">' + priceHTML(d.price) + '</div></button>' +
        stepperHTML(d, list[id]) + '</div>';
    }).join('');
    foot.hidden = false;
    foot.innerHTML = '<div class="drawer__total"><span>' + esc(t.total) + '</span>' + priceHTML(listTotal()) + '</div>' +
      '<p class="drawer__note">' + esc(t.listNote) + '</p>' +
      '<button class="btn btn--line drawer__clear" type="button" data-act="clear">' + esc(t.clear) + '</button>';
  }

  function syncList(bump) {
    var n = listCount(), badge = $('list-badge');
    badge.textContent = n;
    badge.hidden = !n;
    $('list-btn').classList.toggle('has-items', n > 0);
    if (bump && n) {
      badge.classList.remove('bump');
      void badge.offsetWidth;
      badge.classList.add('bump');
    }
    each(sections.querySelectorAll('.card__add'), function (b) {
      var d = byId[b.getAttribute('data-id')], q = d ? list[d.id] || 0 : 0;
      b.classList.toggle('is-on', q > 0);
      b.innerHTML = q ? q : icon('i-plus');
      if (d) b.setAttribute('aria-label', addLabel(d));
    });
    each(pager.querySelectorAll('.page__actions'), function (box) {
      var d = byId[box.getAttribute('data-id')];
      if (d) box.innerHTML = actionsHTML(d);
    });
    renderDrawer();
  }

  function setQty(id, q) {
    if (!byId[id]) return;
    var before = list[id] || 0, key = focusKey();
    q = clamp(q, 0, 30);
    if (q) list[id] = q; else delete list[id];
    syncList(q > before);
    refocus(key);
    if (!before && q) toast(t.added);
    else if (q !== before) announce(L(byId[id].name) + ': ' + t.inListN.replace('{n}', q));
  }

  function openDrawer() {
    if (!LIST_ON) return;
    if (!drawerOpen) remember('drawer');
    drawerOpen = true;
    renderDrawer();
    drawer.classList.add('is-open');
    scrim.classList.add('is-open');
    syncLayers();
    focusOn($('drawer-title'));
  }
  function closeDrawer(quiet) {
    if (!drawerOpen) return;
    drawerOpen = false;
    drawer.classList.remove('is-open');
    scrim.classList.remove('is-open');
    syncLayers();
    if (!quiet) focusBack('drawer', $('list-btn'));
  }

  function pageHTML(d) {
    var photos = d._photos, media = '<div class="page__media"><span class="page__ring" aria-hidden="true"></span>';
    if (photos.length) {
      media += '<div class="frame" data-ar="' + photos[0].ar + '">' +
        '<div class="frame__ph" style="background-image:url(\'' + esc(photos[0].thumb) + '\')"></div>' +
        '<img data-src="' + esc(photos[0].full) + '" alt="' + esc(L(d.name)) + '" draggable="false"></div>';
      var cap = L((CFG.notes || {}).photoCaption);
      if (cap) media += '<p class="page__cap">' + esc(cap) + '</p>';
      if (photos.length > 1) {
        media += '<div class="thumbs">' + photos.map(function (p, i) {
          return '<button type="button" data-photo="' + i + '"' + (i === 0 ? ' class="is-active"' : '') + ' aria-label="' + esc(t.photo) + ' ' + (i + 1) + '">' +
            '<img src="' + esc(p.thumb) + '" alt="" draggable="false"></button>';
        }).join('') + '</div>';
      }
    } else {
      media += '<div class="frame frame--art" data-ar="1.2">' + artHTML(d) + '</div>';
    }
    media += '</div>';

    var desc = L(d.desc), descHTML = '';
    if (desc instanceof Array) descHTML = '<ul class="page__desc">' + desc.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>';
    else if (desc) descHTML = '<p class="page__desc">' + esc(desc) + '</p>';

    var tags = tagsHTML(d), choices = '';
    if (d.choices && d.choices.length) {
      choices = '<div class="choices"><div class="choices__title">' + esc(t.choice) + '</div>' + d.choices.map(function (c) {
        var opts = L(c.options) || [];
        return '<div class="choices__row' + (opts.length > 4 ? ' choices__row--stack' : '') + '"><span class="choices__label">' + esc(L(c.label)) + '</span><span class="choices__opts">' +
          opts.map(function (o) { return '<span>' + esc(o) + '</span>'; }).join('') + '</span></div>';
      }).join('') + '</div>';
    }

    return '<section class="page" data-id="' + esc(d.id) + '">' +
      '<div class="page__info"><div class="page__inner">' +
        '<div class="page__kicker"><b>' + pad2(d._no) + '</b><i></i><span>' + esc(L(d._cat.title)) + '</span></div>' +
        '<h2 class="page__name" tabindex="-1">' + esc(L(d.name)) + '</h2>' +
        '<div class="page__price">' + priceHTML(d.price) + '</div>' +
        (descHTML || tags || choices ? '<div class="page__rule"></div>' : '') + descHTML +
        (tags ? '<div class="page__tags">' + tags + '</div>' : '') + choices +
        (LIST_ON ? '<div class="page__actions" data-id="' + esc(d.id) + '">' + actionsHTML(d) + '</div>' : '') +
      '</div></div>' + media + '</section>';
  }

  function buildPager() {
    if (pagerLang === lang) return;
    pagerLang = lang;
    pager.innerHTML = dishes.map(pageHTML).join('');
    pager.classList.add('is-windowed');
    each(pager.querySelectorAll('.thumbs img'), watchImage);
  }

  function sizeFrames() {
    each(pager.children, function (page) {
      var media = page.querySelector('.page__media'), frame = page.querySelector('.frame');
      if (!media || !frame) return;
      var cs = getComputedStyle(media);
      var thumbs = page.querySelector('.thumbs'), cap = page.querySelector('.page__cap');
      var w = media.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var h = media.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - (thumbs ? 80 : 0) - (cap ? cap.offsetHeight + 12 : 0);
      if (w <= 0 || h <= 0) return;
      var ar = parseFloat(frame.getAttribute('data-ar')) || 4 / 3;
      var fw = Math.min(w, h * ar);
      frame.style.width = Math.floor(fw) + 'px';
      frame.style.height = Math.floor(fw / ar) + 'px';
    });
  }

  function loadPage(i) {
    var page = pager.children[i];
    if (!page) return;
    var img = page.querySelector('.frame > img');
    if (img && !img.getAttribute('src')) {
      img.onload = function () { img.classList.add('is-loaded'); settle(img.parentNode, img); };
      img.src = img.getAttribute('data-src');
    }
  }
  function unloadPage(i) {
    var page = pager.children[i];
    if (!page) return;
    var img = page.querySelector('.frame > img');
    if (img && img.getAttribute('src')) { img.removeAttribute('src'); img.classList.remove('is-loaded'); unsettle(img.parentNode); }
  }

  function scrollStop(page, d) {
    var info = page && page.querySelector('.page__info');
    if (!info) return;
    if (info.scrollHeight > info.clientHeight + 1) {
      info.tabIndex = 0;
      info.setAttribute('role', 'group');
      if (d) info.setAttribute('aria-label', L(d.name));
    } else if (info.hasAttribute('tabindex')) {
      info.removeAttribute('tabindex'); info.removeAttribute('role'); info.removeAttribute('aria-label');
    }
  }

  function setCurrent(i) {
    var moved = detailOpen && i !== detailIndex, d = dishes[i], a = document.activeElement;
    detailIndex = i;
    each(pager.children, function (page, k) {
      var on = k === i;
      page.classList.toggle('is-current', on);
      page.classList.toggle('is-near', Math.abs(k - i) <= 2);
      if ('inert' in page) page.inert = !on;
      page.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (Math.abs(k - i) <= 1) loadPage(k);
      else if (Math.abs(k - i) > 3) unloadPage(k);
    });
    $('detail-count').innerHTML = '<b>' + pad2(i + 1) + '</b> / ' + pad2(dishes.length);
    $('detail-prev').disabled = i <= 0;
    $('detail-next').disabled = i >= dishes.length - 1;
    if (d) detail.setAttribute('aria-label', L(d.name));
    scrollStop(pager.children[i], d);
    if (moved && d) {
      announce(L(d.name) + ', ' + t.dishOf.replace('{i}', i + 1).replace('{n}', dishes.length));
      if (detailOpen && topLayer() === detail && (!a || a === document.body || a.disabled || !reachable(a))) focusOn(pager.children[i].querySelector('.page__name'));
    }
  }

  function nearestPage() {
    var pr = pager.getBoundingClientRect(), mid = pr.left + pr.width / 2, best = 0, bd = Infinity;
    each(pager.children, function (page, k) {
      var r = page.getBoundingClientRect(), dd = Math.abs(r.left + r.width / 2 - mid);
      if (dd < bd) { bd = dd; best = k; }
    });
    return best;
  }

  function goToPage(i, smooth) {
    i = clamp(i, 0, dishes.length - 1);
    var page = pager.children[i];
    if (!page) return;
    if (!smooth) {
      setCurrent(i);
      pager.scrollLeft += page.getBoundingClientRect().left - pager.getBoundingClientRect().left;
      return;
    }
    var delta = page.getBoundingClientRect().left - pager.getBoundingClientRect().left;
    pager.style.scrollSnapType = 'none';
    animateScroll(pager, 'scrollLeft', pager.scrollLeft + delta, 460, function () {
      pager.style.scrollSnapType = '';
      setCurrent(i);
    });
  }

  function cornerOf(el) { return parseFloat(getComputedStyle(el).borderTopLeftRadius) || 16; }
  function rectOf(el) { var r = el.getBoundingClientRect(); return { top: r.top, left: r.left, width: r.width, height: r.height }; }

  function fly(from, to, urlFrom, urlTo, r0, r1, done) {
    var g = document.createElement('div'), finished = false;
    g.className = 'ghost';
    g.innerHTML = '<i style="background-image:url(\'' + urlFrom + '\')"></i><i style="background-image:url(\'' + urlTo + '\')"></i>';
    function place(r, rad) {
      g.style.top = r.top + 'px'; g.style.left = r.left + 'px';
      g.style.width = r.width + 'px'; g.style.height = r.height + 'px';
      g.style.borderRadius = rad + 'px';
    }
    place(from, r0);
    document.body.appendChild(g);
    void g.offsetWidth;
    requestAnimationFrame(function () { place(to, r1); g.classList.add('is-go'); });
    function end() {
      if (finished) return;
      finished = true;
      if (done) done();
      g.style.opacity = '0';
      setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 280);
    }
    g.addEventListener('transitionend', function (e) { if (e.propertyName === 'width') end(); });
    setTimeout(end, 720);
  }

  function openDetail(id, fromCard) {
    var d = byId[id];
    if (!d) return;
    buildPager();
    detailOpen = true;
    detail.classList.add('is-open');
    app.classList.add('has-detail');
    DishPetals.start();
    setTimeout(syncPetals, 500);
    sizeFrames();
    goToPage(d._i, false);
    var page = pager.children[d._i];
    var frame = page.querySelector('.frame');
    syncLayers();
    focusOn(page.querySelector('.page__name'));
    var src = fromCard && fromCard.querySelector('.card__media, .card__thumb');
    if (src && frame && d._photos.length && !REDUCED) {
      frame.style.visibility = 'hidden';
      fly(rectOf(src), rectOf(frame), d._photos[0].thumb, d._photos[0].full, cornerOf(src), 22, function () { frame.style.visibility = ''; });
    }
  }

  function closeDetail(instant) {
    if (!detailOpen) return;
    detailOpen = false;
    var d = dishes[detailIndex];
    var page = pager.children[detailIndex];
    var frame = page && page.querySelector('.frame');
    var card = d && sections.querySelector('.card[data-id="' + d.id + '"]');
    var media = card && card.querySelector('.card__media, .card__thumb');
    if (card && !instant) {
      var mr = main.getBoundingClientRect(), cr = card.getBoundingClientRect();
      if (cr.top < mr.top + 10 || cr.bottom > mr.bottom - 10) {
        main.scrollTop += cr.top + cr.height / 2 - (mr.top + mr.height / 2);
        revealCheck();
      }
    }
    var active = page && page.querySelector('.thumbs .is-active');
    var first = !active || active.getAttribute('data-photo') === '0';
    if (!instant && !REDUCED && media && frame && d._photos.length && first && view === 'menu') {
      frame.style.visibility = 'hidden';
      fly(rectOf(frame), rectOf(media), d._photos[0].full, d._photos[0].thumb, 22, cornerOf(media), function () {
        setTimeout(function () { frame.style.visibility = ''; }, 300);
      });
    }
    detail.classList.remove('is-open');
    app.classList.remove('has-detail');
    syncLayers();
    if (!instant && card) focusOn(card.querySelector('.card__open'));
    dishSkyUntil = instant ? 0 : Date.now() + 480;
    syncPetals();
    setTimeout(syncPetals, 520);
    updateSpy();
  }

  function showPhoto(page, i) {
    var d = byId[page.getAttribute('data-id')];
    var p = d && d._photos[i];
    if (!p) return;
    var frame = page.querySelector('.frame'), img = frame.querySelector('img'), ph = frame.querySelector('.frame__ph');
    each(page.querySelectorAll('.thumbs button'), function (b, k) { b.classList.toggle('is-active', k === i); });
    img.classList.remove('is-loaded');
    unsettle(frame);
    ph.style.backgroundImage = 'url("' + p.thumb + '")';
    frame.setAttribute('data-ar', p.ar);
    img.setAttribute('data-src', p.full);
    sizeFrames();
    img.onload = function () { img.classList.add('is-loaded'); settle(frame, img); };
    img.src = p.full;
  }

  function setLang(l, force) {
    if (!LANG_INFO[l] || (l === lang && !force)) return;
    var keep = activeCat;
    lang = l;
    t = T[lang];
    renderChrome();
    renderNav();
    renderSections();
    renderFoot();
    pagerLang = null;
    if (detailOpen) { buildPager(); sizeFrames(); goToPage(detailIndex, false); }
    syncList(false);
    activeCat = null;
    if (keep && $('sec-' + keep) && keep !== cats[0].id) main.scrollTop = Math.max(0, secTop($('sec-' + keep)) - 18);
    updateSpy();
    revealCheck();
  }

  function openMenu(l) {
    if (view === 'menu') return;
    if (l && l !== lang) setLang(l);
    view = 'menu';
    lastActive = Date.now();
    main.scrollTop = 0;
    replayReveal();
    app.classList.remove('is-cover');
    syncLayers();
    focusOn(main);
    MenuPetals.start(); FrontPetals.start();
    setTimeout(revealCheck, 160);
    setTimeout(function () { syncPetals(); updateSpy(); revealCheck(); }, 1000);
    updateSpy();
    keepAwake();
    setTimeout(buildPager, 600);
  }

  function showCover(reset) {
    view = 'cover';
    hideIdle(true); hideConfirm(true); closeA11y(true);
    CoverPetals.start();
    setTimeout(syncPetals, 1000);
    app.classList.add('is-cover');
    syncLayers();
    focusOn($('cover-open'));
    if (reset) {
      setTimeout(function () {
        if (view !== 'cover') return;
        list = {};
        closeDrawer(true);
        closeDetail(true);
        if (KIOSK) resetPrefs();
        resetZoom();
        if (lang !== DEFAULT_LANG) setLang(DEFAULT_LANG); else syncList(false);
        main.scrollTop = 0;
        main._anim = 0;
        maybeRefresh();
      }, 950);
    }
  }

  function maybeRefresh() {
    if (!REFRESH_MS || Date.now() - LOADED_AT < REFRESH_MS) return;
    if (navigator.onLine === false || view !== 'cover') return;
    location.reload();
  }

  var idleShown = false;
  var answering = false, answerTimer = 0, quietUntil = 0;
  function showIdle(left) {
    $('idle-n').textContent = left;
    $('idle-arc').style.strokeDashoffset = String(220 * (1 - left / IDLE_WARN));
    if (idleShown) return;
    remember('idle');
    answering = false;
    idleShown = true;
    idleBox.classList.add('is-open');
    syncLayers();
    focusOn($('idle-stay'));
  }
  function hideIdle(quiet) {
    if (!idleShown) return;
    idleShown = false;
    answering = false; clearTimeout(answerTimer);
    idleBox.classList.remove('is-open');
    syncLayers();
    if (!quiet) focusBack('idle');
  }
  function tick() {
    if (view !== 'menu') { maybeRefresh(); return; }
    if (!IDLE) return;
    var idleFor = (Date.now() - lastActive) / 1000;
    if (idleFor >= IDLE) { showCover(true); return; }
    if (idleFor >= IDLE - IDLE_WARN) showIdle(Math.max(1, Math.ceil(IDLE - idleFor)));
  }
  function poke() {
    lastActive = Date.now();
    if (idleShown && !answering) hideIdle();
  }

  var confirmShown = false;
  function showConfirm() {
    if (!confirmShown) remember('confirm');
    confirmShown = true;
    confirmBox.classList.add('is-open');
    syncLayers();
    focusOn($('confirm-no'));
  }
  function hideConfirm(quiet) {
    if (!confirmShown) return;
    confirmShown = false;
    confirmBox.classList.remove('is-open');
    syncLayers();
    if (!quiet) focusBack('confirm', $('logo-btn'));
  }

  var PREF_KEY = 'one-menu-a11y';
  var prefs = { text: 0, contrast: false, still: false };
  var a11yView = 'options';
  function loadPrefs() {
    try {
      var p = JSON.parse(localStorage.getItem(PREF_KEY) || 'null');
      if (p) { prefs.text = clamp(+p.text || 0, 0, 2); prefs.contrast = !!p.contrast; prefs.still = !!p.still; }
    } catch (e) { }
  }
  function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) { } }
  function contrastOn() { return prefs.contrast || OS_CONTRAST; }
  function applyPrefs() {
    var root = document.documentElement;
    root.classList.toggle('a11y-t1', prefs.text === 1);
    root.classList.toggle('a11y-t2', prefs.text === 2);
    root.classList.toggle('a11y-contrast', contrastOn());
    root.classList.toggle('a11y-still', prefs.still);
    REDUCED = OS_REDUCED || prefs.still;
    if (REDUCED) { each(sections.querySelectorAll('.sec, .card'), function (el) { el.classList.add('is-in'); }); pendingReveal = []; }
    syncPetals();
    onResize();
  }
  function resetPrefs() {
    if (!prefs.text && !prefs.contrast && !prefs.still) return;
    prefs = { text: 0, contrast: false, still: false };
    applyPrefs(); savePrefs(); renderA11y();
  }
  function setPref(key, value) {
    var k = focusKey();
    prefs[key] = value;
    applyPrefs(); savePrefs(); renderA11y();
    refocus(k);
  }
  function resetZoom() {
    var m = document.querySelector('meta[name="viewport"]'), c = m && m.getAttribute('content');
    if (!c || !window.visualViewport || Math.abs(window.visualViewport.scale - 1) < .01) return;
    m.setAttribute('content', c + ', maximum-scale=1');
    setTimeout(function () { m.setAttribute('content', c); }, 400);
  }
  function switchHTML(key, label, on) {
    return '<button class="a11y__toggle" type="button" role="switch" aria-checked="' + (on ? 'true' : 'false') + '" data-a11y="' + key + '">' +
      '<span>' + esc(label) + '</span><i class="a11y__switch" aria-hidden="true"></i></button>';
  }
  function statementHTML() {
    var blocks = L((CFG.accessibility || {}).statement) || [];
    if (!(blocks instanceof Array)) return '';
    function phones(text) {
      return text.replace(/0\d{1,2}-\d{7}/g, function (n) {
        return KIOSK ? '<span dir="ltr">' + n + '</span>' : '<a href="tel:' + n.replace(/\D/g, '') + '" dir="ltr">' + n + '</a>';
      });
    }
    return blocks.map(function (b) {
      return (b.h ? '<h3>' + esc(b.h) + '</h3>' : '') + (b.p || []).map(function (x) { return '<p>' + phones(esc(x)) + '</p>'; }).join('');
    }).join('');
  }
  function renderA11y() {
    var html;
    if (!$('a11y-body')) return;
    if (a11yView === 'statement') {
      html = '<h2 class="idle__title a11y__title" id="a11y-title" tabindex="-1">' + esc(t.statement) + '</h2>' +
        '<div class="a11y__text">' + statementHTML() + '</div>' +
        '<button class="btn btn--line a11y__back" type="button" data-a11y="options">' + esc(t.a11yTitle) + '</button>';
    } else {
      html = '<h2 class="idle__title a11y__title" id="a11y-title" tabindex="-1">' + esc(t.a11yTitle) + '</h2>' +
        '<div class="a11y__group" role="group" aria-labelledby="a11y-size"><div class="a11y__label" id="a11y-size">' + esc(t.textSize) + '</div>' +
        '<div class="a11y__sizes">' + t.sizes.map(function (name, i) {
          return '<button type="button" data-a11y="text" data-v="' + i + '" aria-pressed="' + (prefs.text === i ? 'true' : 'false') + '">' +
            '<span class="a11y__size a11y__size--' + i + '">' + esc(name) + '</span></button>';
        }).join('') + '</div></div>' +
        switchHTML('contrast', t.contrast, contrastOn()) + switchHTML('still', t.still, REDUCED) +
        '<p class="a11y__hint">' + esc(t.zoomHint) + '</p>' +
        '<div class="a11y__foot"><button class="a11y__link" type="button" data-a11y="statement">' + esc(t.statement) + '</button>' +
        '<button class="a11y__link" type="button" data-a11y="reset">' + esc(t.a11yReset) + '</button></div>';
    }
    $('a11y-body').innerHTML = html;
  }
  function openA11y(v) {
    if (!a11yBox) return;
    if (!a11yOpen) remember('a11y');
    a11yOpen = true;
    a11yView = v || 'options';
    renderA11y();
    a11yBox.classList.add('is-open');
    syncLayers();
    focusOn($('a11y-title'));
  }
  function closeA11y(quiet) {
    if (!a11yOpen) return;
    a11yOpen = false;
    a11yBox.classList.remove('is-open');
    syncLayers();
    if (!quiet) focusBack('a11y');
  }

  var toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1700);
  }

  var PETAL_AMOUNT = CFG.petals === undefined ? 1 : clamp(+CFG.petals || 0, 0, 3);
  var PETAL_SIZE = clamp(+CFG.petalSize || 1, .4, 2);
  var PETAL_OPACITY = clamp(+CFG.petalOpacity || 1, .2, 1.5);
  var PETALS_FRONT = CFG.petalsInFront !== false;

  var STAMP = 96, stamps = null;
  function petalStamp(base, tip, fit, halo) {
    var cv = document.createElement('canvas'), c = cv.getContext('2d'), s = STAMP * fit, g;
    cv.width = cv.height = STAMP;
    c.translate(STAMP / 2, STAMP / 2);
    g = c.createLinearGradient(0, s * .5, 0, -s * .5);
    g.addColorStop(0, base); g.addColorStop(1, tip);
    c.fillStyle = g;
    if (halo) { c.shadowColor = 'rgba(0, 0, 0, ' + halo + ')'; c.shadowBlur = STAMP * .09; }
    c.beginPath();
    c.moveTo(0, s * .5);
    c.bezierCurveTo(-s * .62, s * .18, -s * .5, -s * .42, -s * .13, -s * .5);
    c.lineTo(0, -s * .36);
    c.lineTo(s * .13, -s * .5);
    c.bezierCurveTo(s * .5, -s * .42, s * .62, s * .18, 0, s * .5);
    c.closePath();
    c.fill();
    return { img: cv, fit: fit };
  }
  function petalStamps() {
    if (!stamps) {
      stamps = {
        lit: petalStamp('#e9dcc6', '#fdfbf6', .9), shade: petalStamp('#bdb09b', '#ded3c0', .9),
        nearLit: petalStamp('#eee2cd', '#fffdf9', .76, .5), nearShade: petalStamp('#d3c6b0', '#eee6d7', .76, .5)
      };
    }
    return stamps;
  }

  function makePetals(canvas, opt) {
    var ctx = canvas && canvas.getContext && canvas.getContext('2d');
    var W = 0, H = 0, dpr = 1, petals = [], dust = [], running = false, last = 0, clock = Math.random() * 60, seeded = false;
    var inL = false, inR = false, inB = false;
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function resize() {
      var box = canvas.offsetParent || canvas.parentNode;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      inL = canvas.offsetLeft > 1;
      inR = box.clientWidth - canvas.offsetLeft - W > 1;
      inB = box.clientHeight - canvas.offsetTop - H > 1;
    }
    function edgeFade(p) {
      var a = 1;
      if (inL) a = Math.min(a, p.x / opt.fade);
      if (inR) a = Math.min(a, (W - p.x) / opt.fade);
      if (inB) a = Math.min(a, (H - p.y) / opt.fade);
      return a < 0 ? 0 : a;
    }
    function petal(initial) {
      var z = Math.pow(Math.random(), 1.5);
      var p = {
        z: z, s: (opt.size[0] + (opt.size[1] - opt.size[0]) * z) * PETAL_SIZE, x: 0, y: 0,
        vx: -(11 + 24 * z) * rnd(.75, 1.25), vy: (17 + 27 * z) * rnd(.8, 1.25) * (opt.speed || 1),
        rot: rnd(0, 6.283), vr: rnd(-1.1, 1.1), ph: rnd(0, 6.283), vph: rnd(1.1, 2.4), sway: rnd(8, 26),
        a: Math.min(1, (opt.solid[0] + (opt.solid[1] - opt.solid[0]) * z) * rnd(.85, 1) * PETAL_OPACITY), ex: 0, ey: 0
      };
      if (initial) { p.x = rnd(-20, W * 1.04); p.y = rnd(-H * .1, H); }
      else if (Math.random() * (W * p.vy - H * p.vx) < W * p.vy) { p.x = rnd(0, W * 1.1); p.y = -rnd(20, 70) - p.s; }
      else { p.x = W + rnd(20, 70) + p.s; p.y = rnd(-H * .1, H * .92); }
      return p;
    }
    function speck() {
      return { x: rnd(0, W), y: rnd(0, H), r: rnd(.6, 2.3), a: rnd(.25, .85), tw: rnd(0, 6.283), vt: rnd(.5, 1.7), vx: rnd(-5, 3), vy: rnd(-7, -1), ex: 0, ey: 0 };
    }
    function seed() {
      var area = W * H / 40000, i;
      var n = Math.min(120, Math.round(area * opt.density * PETAL_AMOUNT));
      var m = Math.min(90, Math.round(area * (opt.dust || 0) * Math.min(PETAL_AMOUNT, 1.5)));
      petals = []; dust = []; seeded = true;
      for (i = 0; i < n; i++) petals.push(petal(true));
      for (i = 0; i < m; i++) dust.push(speck());
    }
    function wrap(v, size) { var span = size + 80; return ((v + 40) % span + span) % span - 40; }
    function frame(now) {
      if (!running) return;
      requestAnimationFrame(frame);
      if (now - last < 30) return;
      var dt = Math.min(.07, (now - last) / 1000), st = petalStamps(), i, p, f, k, c, s, img, side, wind;
      last = now; clock += dt;
      wind = Math.sin(clock * .21) * 12 + Math.sin(clock * .083 + 2) * 9;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#e6c88e';
      for (i = 0; i < dust.length; i++) {
        p = dust[i];
        p.tw += p.vt * dt; p.x += (p.vx + p.ex) * dt; p.y += (p.vy + p.ey) * dt;
        p.ex *= .92; p.ey *= .92;
        if (p.y < -5) { p.y = H + 5; p.x = rnd(0, W); } else if (p.y > H + 5) p.y = -5;
        if (p.x < -5) p.x = W + 5; else if (p.x > W + 5) p.x = -5;
        ctx.globalAlpha = Math.max(0, p.a * opt.alpha * (.4 + .6 * Math.sin(p.tw))) * (opt.fade ? edgeFade(p) : 1);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      for (i = 0; i < petals.length; i++) {
        p = petals[i];
        p.ph += p.vph * dt; p.rot += p.vr * dt;
        p.x += (p.vx + wind * (.35 + .65 * p.z) + Math.sin(p.ph) * p.sway + p.ex) * dt; p.y += (p.vy + p.ey) * dt;
        p.ex *= .93; p.ey *= .93;
        if (p.y > H + 40 + p.s || p.x < -50 - p.s || p.x > W + 110 + p.s) petals[i] = p = petal(false);
        f = Math.cos(p.ph * .8);
        k = (.32 + .68 * Math.abs(f)) * dpr; c = Math.cos(p.rot); s = Math.sin(p.rot);
        ctx.setTransform(c * dpr, s * dpr, -s * k, c * k, p.x * dpr, p.y * dpr);
        ctx.globalAlpha = p.a * opt.alpha * (opt.fade ? edgeFade(p) : 1);
        img = opt.near ? (f > 0 ? st.nearLit : st.nearShade) : (f > 0 ? st.lit : st.shade);
        side = p.s / img.fit;
        ctx.drawImage(img.img, -side / 2, -side / 2, side, side);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
    }
    return {
      start: function () {
        if (!ctx || REDUCED || running) return;
        resize();
        if (!seeded) seed();
        running = true; last = performance.now();
        requestAnimationFrame(frame);
      },
      stop: function () { running = false; },
      running: function () { return running; },
      count: function () { return petals.length; },
      resize: function () { if (!ctx) return; resize(); if (running) seed(); else { petals = []; dust = []; seeded = false; } },
      push: function (x, y, force) {
        if (!running) return 0;
        var R = 190, hit = 0, at = canvas.getBoundingClientRect(), i, p, dx, dy, d, k;
        x -= at.left; y -= at.top;
        for (i = 0; i < petals.length; i++) {
          p = petals[i]; dx = p.x - x; dy = p.y - y; d = Math.sqrt(dx * dx + dy * dy);
          if (d >= R) continue;
          if (d < 1) { dx = 1; dy = 0; d = 1; }
          k = (1 - d / R) * force;
          p.ex += dx / d * k; p.ey += dy / d * k;
          p.vr = clamp(p.vr + (Math.random() - .5) * 3 * (1 - d / R), -4, 4);
          hit++;
        }
        for (i = 0; i < dust.length; i++) {
          p = dust[i]; dx = p.x - x; dy = p.y - y; d = Math.sqrt(dx * dx + dy * dy);
          if (d >= R) continue;
          if (d < 1) { dx = 1; dy = 0; d = 1; }
          k = (1 - d / R) * force * .6;
          p.ex += dx / d * k; p.ey += dy / d * k;
        }
        return hit;
      },
      shift: function (dy) {
        if (!running || !dy) return;
        var i;
        for (i = 0; i < petals.length; i++) petals[i].y = wrap(petals[i].y - dy * (opt.drift[0] + (opt.drift[1] - opt.drift[0]) * petals[i].z), H);
        for (i = 0; i < dust.length; i++) dust[i].y = wrap(dust[i].y - dy * .08, H);
      }
    };
  }
  var CoverPetals = makePetals($('petals'), { density: 2.3, dust: 1.6, alpha: 1, size: [8, 25], solid: [.4, .76], drift: [0, 0] });
  var MenuPetals = makePetals($('bg-petals'), { density: 1.9, dust: 1, alpha: .9, size: [7, 22], solid: [.4, .76], drift: [.14, .34] });
  var FrontPetals = makePetals(PETALS_FRONT ? $('front-petals') : null,
    { density: .4, dust: 0, alpha: 1, size: [17, 32], solid: [.66, .78], drift: [.6, .9], near: true, speed: 1.35 });
  var DishPetals = makePetals($('dish-petals'), { density: 1.3, dust: .9, alpha: .88, size: [7, 22], solid: [.4, .76], drift: [0, 0], fade: 120 });

  var dishSkyUntil = 0;
  function syncPetals() {
    var shown = document.visibilityState !== 'hidden', menu = shown && view === 'menu';
    var quiet = REDUCED || contrastOn() || ZOOMED;
    function run(sky, on) { if (on && !quiet) sky.start(); else sky.stop(); }
    run(CoverPetals, shown && view === 'cover');
    run(MenuPetals, menu && !detailOpen);
    run(FrontPetals, menu && !detailOpen);
    run(DishPetals, menu && (detailOpen || Date.now() < dishSkyUntil));
  }
  function blow(x, y, force) {
    if (view === 'cover') return CoverPetals.push(x, y, force);
    if (detailOpen) return DishPetals.push(x, y, force);
    return MenuPetals.push(x, y, force) + FrontPetals.push(x, y, force);
  }

  var wakeLock = null;
  function keepAwake() {
    if (GUEST_PHONE) return;
    if (wakeLock || !navigator.wakeLock || document.visibilityState !== 'visible') return;
    try {
      navigator.wakeLock.request('screen').then(function (lock) {
        wakeLock = lock;
        lock.addEventListener('release', function () { wakeLock = null; });
      }).catch(function () {});
    } catch (e) { }
  }

  function warmCache() {
    if (GUEST_PHONE) return;
    if (!('serviceWorker' in navigator) || !window.fetch) return;
    var urls = [];
    dishes.forEach(function (d) { d._photos.forEach(function (p) { urls.push(p.thumb, p.full); }); });
    (function next() {
      var u = urls.shift();
      if (!u) return;
      fetch(u).then(next, next);
    })();
  }

  function onClick(e) {
    var el = e.target;
    var langBtn = closest(el, '[data-lang]');

    var ax = closest(el, '[data-a11y]');
    if (ax) {
      var what = ax.getAttribute('data-a11y');
      if (what === 'open') openA11y('options');
      else if (what === 'statement-open') openA11y('statement');
      else if (what === 'statement' || what === 'options') { a11yView = what; renderA11y(); focusOn($('a11y-title')); $('a11y').querySelector('.a11y__card').scrollTop = 0; }
      else if (what === 'text') setPref('text', +ax.getAttribute('data-v'));
      else if (what === 'contrast') setPref('contrast', !prefs.contrast);
      else if (what === 'still') setPref('still', !prefs.still);
      else if (what === 'reset') { resetPrefs(); focusOn($('a11y-title')); }
      return;
    }
    if (a11yOpen) { if (el === a11yBox) closeA11y(); return; }

    if (view === 'cover') {
      openMenu(langBtn ? langBtn.getAttribute('data-lang') : null);
      return;
    }
    if (langBtn) { setLang(langBtn.getAttribute('data-lang')); return; }

    var act = closest(el, '[data-act]');
    if (act) {
      var id = act.getAttribute('data-id'), a = act.getAttribute('data-act');
      if (a === 'add') setQty(id, (list[id] || 0) + 1);
      else if (a === 'dec') setQty(id, (list[id] || 0) - 1);
      else if (a === 'clear') { list = {}; syncList(false); toast(t.cleared); }
      else if (a === 'top') animateScroll(main, 'scrollTop', 0, 900);
      else if (a === 'open') { closeDrawer(true); openDetail(id, null); }
      else if (a === 'list') openDrawer();
      return;
    }

    var thumb = closest(el, '.thumbs button');
    if (thumb) { showPhoto(closest(thumb, '.page'), +thumb.getAttribute('data-photo')); return; }

    var frame = closest(el, '.frame');
    if (frame && detailOpen) {
      var page = closest(frame, '.page'), d = byId[page.getAttribute('data-id')];
      if (d && d._photos.length > 1) {
        var cur = page.querySelector('.thumbs .is-active');
        showPhoto(page, ((cur ? +cur.getAttribute('data-photo') : 0) + 1) % d._photos.length);
      }
      return;
    }

    var card = closest(el, '.card');
    if (card) { openDetail(card.getAttribute('data-id'), card); return; }

    var navItem = closest(el, '.nav__item');
    if (navItem) { goToSection(navItem.getAttribute('data-cat')); return; }
  }

  document.addEventListener('click', onClick);

  $('detail-close').addEventListener('click', function (e) { e.stopPropagation(); closeDetail(); });
  $('detail-prev').addEventListener('click', function (e) { e.stopPropagation(); goToPage(detailIndex - 1, true); });
  $('detail-next').addEventListener('click', function (e) { e.stopPropagation(); goToPage(detailIndex + 1, true); });
  $('list-btn').addEventListener('click', function (e) { e.stopPropagation(); openDrawer(); });
  $('drawer-close').addEventListener('click', function (e) { e.stopPropagation(); closeDrawer(); });
  if ($('a11y-close')) $('a11y-close').addEventListener('click', function (e) { e.stopPropagation(); closeA11y(); });
  scrim.addEventListener('click', function (e) { e.stopPropagation(); closeDrawer(); });
  $('idle-stay').addEventListener('click', function (e) { e.stopPropagation(); poke(); });
  $('confirm-no').addEventListener('click', function (e) { e.stopPropagation(); hideConfirm(); });
  $('confirm-yes').addEventListener('click', function (e) { e.stopPropagation(); showCover(true); });
  confirmBox.addEventListener('click', function (e) { if (e.target === confirmBox) { e.stopPropagation(); hideConfirm(); } });

  (function () {
    var logo = $('logo-btn'), timer = 0, held = false;
    function down() { held = false; clearTimeout(timer); timer = setTimeout(function () { held = true; location.reload(); }, 2000); }
    function up() { clearTimeout(timer); }
    logo.addEventListener('touchstart', down, { passive: true });
    logo.addEventListener('mousedown', down);
    ['touchend', 'touchcancel', 'mouseup', 'mouseleave'].forEach(function (ev) { logo.addEventListener(ev, up); });
    logo.addEventListener('click', function (e) {
      e.stopPropagation();
      if (held) return;
      if (listCount() > 0) showConfirm(); else showCover(true);
    });
  })();

  var pagerTick = false;
  pager.addEventListener('scroll', function () {
    if (pagerTick) return;
    pagerTick = true;
    requestAnimationFrame(function () {
      pagerTick = false;
      if (!detailOpen || pager._anim) return;
      var i = nearestPage();
      if (i !== detailIndex) setCurrent(i);
    });
  }, { passive: true });

  nav.addEventListener('focusin', function (e) {
    var b = closest(e.target, '.nav__item');
    if (!b) return;
    var r = b.getBoundingClientRect(), nr = nav.getBoundingClientRect(), pad = 6;
    if (r.width <= nr.width - 2 * pad) {
      if (r.left < nr.left + pad) nav.scrollLeft -= nr.left + pad - r.left;
      else if (r.right > nr.right - pad) nav.scrollLeft += r.right - (nr.right - pad);
    }
    if (r.top < nr.top) nav.scrollTop -= nr.top - r.top;
    else if (r.bottom > nr.bottom) nav.scrollTop += r.bottom - nr.bottom;
  });

  var mainTick = false, lastTop = 0;
  main.addEventListener('scroll', function () {
    if (mainTick) return;
    mainTick = true;
    requestAnimationFrame(function () {
      mainTick = false;
      var top = main.scrollTop;
      MenuPetals.shift(top - lastTop);
      FrontPetals.shift(top - lastTop);
      lastTop = top;
      updateSpy(); revealCheck();
    });
  }, { passive: true });

  var gustAt = null;
  function gust(e) {
    var pt = e.touches ? e.touches[0] : e;
    if (!pt) return;
    var force = e.type === 'mousemove' ? 60 : (e.type === 'touchmove' ? 130 : 280);
    if (gustAt) { gustAt.x = pt.clientX; gustAt.y = pt.clientY; gustAt.f = Math.max(gustAt.f, force); return; }
    gustAt = { x: pt.clientX, y: pt.clientY, f: force };
    requestAnimationFrame(function () {
      var g = gustAt;
      gustAt = null;
      blow(g.x, g.y, g.f);
    });
  }
  ['touchstart', 'touchmove', 'mousedown', 'mousemove'].forEach(function (ev) {
    document.addEventListener(ev, gust, { passive: true });
  });
  ['touchstart', 'wheel', 'mousedown'].forEach(function (ev) {
    main.addEventListener(ev, function () { main._anim = 0; spyLock = 0; }, { passive: true });
  });

  sections.addEventListener('touchstart', function (e) {
    var card = closest(e.target, '.card'), d = card && byId[card.getAttribute('data-id')];
    if (d && d._photos[0] && !d._warm) { d._warm = true; new Image().src = d._photos[0].full; }
  }, { passive: true });

  var lastTurn = 0;
  document.addEventListener('keydown', function (e) {
    var k = e.key, wasIdle = idleShown;
    poke();
    if (wasIdle) { e.preventDefault(); return; }
    if (k === 'Tab') { trapTab(e); return; }
    if (k === 'Escape') {
      if (a11yOpen) closeA11y(); else if (confirmShown) hideConfirm(); else if (drawerOpen) closeDrawer(); else if (detailOpen) closeDetail();
      return;
    }
    if (a11yOpen || confirmShown || drawerOpen) return;
    if (view === 'cover') {
      if ((k === 'Enter' || k === ' ') && !closest(e.target, 'button')) openMenu();
      return;
    }
    if (detailOpen && (k === 'ArrowLeft' || k === 'ArrowRight') && !e.altKey && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      var now = Date.now();
      if (e.repeat && (pager._anim || now - lastTurn < 380)) return;
      lastTurn = now;
      var fwd = (k === 'ArrowLeft') === (LANG_INFO[lang].dir === 'rtl');
      goToPage(detailIndex + (fwd ? 1 : -1), true);
    }
  });

  document.addEventListener('wheel', poke, { passive: true, capture: true });
  document.addEventListener('scroll', poke, { passive: true, capture: true });
  document.addEventListener('mousemove', function () { if (!idleShown) poke(); }, { passive: true, capture: true });
  function answerStart() {
    if (!idleShown) { poke(); return; }
    answering = true;
    clearTimeout(answerTimer);
    lastActive = Date.now();
  }
  function answerEnd() {
    if (!idleShown || !answering) return;
    clearTimeout(answerTimer);
    answerTimer = setTimeout(function () {
      answering = false; quietUntil = Date.now() + 350; poke();
    }, 450);
  }
  ['touchstart', 'mousedown'].forEach(function (ev) { document.addEventListener(ev, answerStart, { passive: true, capture: true }); });
  ['touchend', 'touchcancel', 'mouseup'].forEach(function (ev) { document.addEventListener(ev, answerEnd, { passive: true, capture: true }); });
  document.addEventListener('click', function (e) {
    if (!idleShown && Date.now() >= quietUntil) return;
    e.stopPropagation(); e.preventDefault();
    clearTimeout(answerTimer);
    answering = false; quietUntil = 0;
    poke();
  }, true);

  function stop(e) { e.preventDefault(); }
  document.addEventListener('contextmenu', stop);
  document.addEventListener('dragstart', stop);

  var ENLARGED = false, ZOOMED = false;
  function zoomCheck() {
    var vv = window.visualViewport, sc = vv && vv.scale ? vv.scale : 1;
    var e = sc >= (ENLARGED ? 1.03 : 1.05), z = sc >= (ZOOMED ? 1.3 : 1.5);
    if (e === ENLARGED && z === ZOOMED) return;
    ENLARGED = e; ZOOMED = z;
    document.documentElement.classList.toggle('is-enlarged', e);
    document.documentElement.classList.toggle('is-zoomed', z);
    syncPetals();
  }
  if (window.visualViewport && window.visualViewport.addEventListener) {
    window.visualViewport.addEventListener('resize', zoomCheck);
    window.visualViewport.addEventListener('scroll', zoomCheck);
    ['gesturechange', 'gestureend', 'touchend'].forEach(function (ev) { document.addEventListener(ev, zoomCheck, { passive: true }); });
    zoomCheck();
  }

  var resizeTimer = 0;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      CoverPetals.resize(); MenuPetals.resize(); FrontPetals.resize(); DishPetals.resize();
      if (detailOpen) { sizeFrames(); goToPage(detailIndex, false); }
      var keep = activeCat;
      activeCat = null;
      setActiveNav(keep);
      updateSpy();
      revealCheck();
    }, 120);
  }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') keepAwake();
    syncPetals();
  });

  $('drawer-title').tabIndex = -1;
  loadPrefs();
  setLang(DEFAULT_LANG, true);
  applyPrefs();
  syncLayers();
  syncPetals();
  setInterval(tick, 1000);
  keepAwake();

  var APP_VERSION = '10';
  (function () {
    var KEY = 'one-menu-version', seen = null;
    try {
      seen = localStorage.getItem(KEY);
      localStorage.setItem(KEY, APP_VERSION);
      if (localStorage.getItem(KEY) !== APP_VERSION) return;
    } catch (e) { return; }
    var hadOffline = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
    if (seen === APP_VERSION || (seen === null && !hadOffline) || !window.caches) return;
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf('one-menu-') === 0 && k !== 'one-menu-v' + APP_VERSION;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { location.reload(); }, function () {});
  })();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        if (reg && reg.update) { try { reg.update().catch(function () {}); } catch (e) { } }
        setTimeout(warmCache, 4000);
      }).catch(function () {});
    });
  }

  window.ONE_MENU_APP = {
    open: openMenu, cover: showCover, lang: setLang,
    dish: function (id) { openDetail(id, sections.querySelector('.card[data-id="' + id + '"]')); },
    idle: function (seconds) { lastActive = Date.now() - seconds * 1000; tick(); },
    petals: function () {
      return {
        cover: CoverPetals.running(), coverCount: CoverPetals.count(),
        menu: MenuPetals.running(), menuCount: MenuPetals.count(),
        front: FrontPetals.running(), frontCount: FrontPetals.count(),
        dish: DishPetals.running(), dishCount: DishPetals.count()
      };
    },
    gust: function (x, y, force) { return blow(x, y, force || 280); },
    a11y: function (p) { if (p) { for (var k in p) prefs[k] = p[k]; applyPrefs(); savePrefs(); renderA11y(); } return { text: prefs.text, contrast: contrastOn(), still: REDUCED, open: a11yOpen, kiosk: KIOSK }; },
    top: function () { return topLayer().id; },
    state: function () { return { view: view, lang: lang, list: list, detailOpen: detailOpen, detailIndex: detailIndex, drawerOpen: drawerOpen, activeCat: activeCat, listOn: LIST_ON, guestPhone: GUEST_PHONE, enlarged: ENLARGED, zoomed: ZOOMED }; }
  };
})();
