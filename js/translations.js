/* ===== TRANSLATIONS & SMOOTH LANGUAGE SWITCHER ===== */
const T = {
  uk: {
    tag: 'персональні заняття',
    n0: 'Головна',
    n1: 'Записатися',
    n2: 'Календар часу',
    n3: 'Запис у три кроки',
    n4: 'Переваги',
    open_t: 'Запис відкрито',
    open_s: 'Онлайн або очно · 60 хв',
    pick_h: 'Обрати годину',
    kicker: 'Зимовий набір 2026',
    h1: 'Навчайся легко та створюй <em>круті проєкти</em>',
    sub: 'Обирай зручний день у календарі, знаходь вільну годину та приходь на перший захопливий урок!',
    chip60: '60 хв',
    ct: 'Індивідуальні заняття',
    nx: 'Обраний час',
    join: 'Записатися',
    pick: 'Оберіть час',
    y1: 'Календар часу',
    y2: 'Як записатися',
    mode: 'Онлайн або очно',
    co: 'Вартість',
    per: 'за годину · 60 хв',
    s1: 'вільних днів / 26 тижнів',
    cc: 'Календар вільного часу',
    cs: 'Наведіть на день для швидкого перегляду',
    lf: 'Вільно',
    lp: 'Частково',
    lb: 'Зайнято',
    lo: 'Вихідний',
    note: 'Усі години вказано за Europe/Oslo. Запис доступний щонайменше за 4 години до заняття.',
    pt: 'Вибір часу',
    sl: 'Початок заняття',
    fr: 'вільно',
    du: 'Тривалість',
    dv: '60 хвилин',
    book: 'Записатися на',
    hint: 'Для запису потрібні ім’я та номер телефону',
    ben_k: 'Переваги навчання',
    ben_t: 'Чому діти та учні обожнюють kuruma.',
    b1: 'Максимум практики',
    b1d: 'Кожне заняття побудоване на реальних іграх і задачах без нудної теорії — результат відчутний вже з першого уроку!',
    b2: 'Персональний план',
    b2d: 'Програма адаптується під твій рівень, інтереси та комфортний темп — вчитися завжди цікаво.',
    b3: 'Видимий прогрес',
    b3d: 'Чіткі кроки, дружня підтримка та власні міні-проєкти, якими хочеться пишатися.',
    stt: 'Запис у три кроки',
    a1: 'Оберіть день',
    a1d: 'Кольори підкажуть, де є вільні години.',
    a2: 'Оберіть час',
    a2d: 'Натисніть на зручний вільний час.',
    a3: 'Підтвердьте',
    a3d: 'Залиште ім’я та номер телефону.',
    mt: 'Новий запис',
    m_eye: 'ПІДТВЕРДЖЕННЯ',
    m_sub: 'Перевірте дату та вкажіть, як з вами зв’язатися.',
    m_price: 'Ціна за заняття',
    m_fmt: 'Формат заняття',
    fmt_on: 'Онлайн',
    fmt_on_s: 'Відеозв’язок',
    fmt_off: 'Очно',
    fmt_off_s: 'Зустріч на місці',
    loc_t: 'Місце проведення',
    loc_open: 'Відкрити в Google Maps',
    loc_note: 'Карта Google завантажується після вибору очного заняття.',
    send: 'Підтвердити запис',
    nm: 'Ваше ім’я',
    nm_p: 'Як до вас звертатися?',
    ph: 'Номер телефону',
    ph_p: '+47',
    m_top: 'Тема заняття (необов’язково)',
    m_top_p: 'Що хочете вивчити?',
    m_com: 'Коментар (необов’язково)',
    m_com_p: 'Побажання до заняття',
    m_mail: 'Електронна пошта для підтвердження (необов’язково)',
    m_note: 'Контактні дані потрібні для запису та зв’язку щодо заняття.',
    ok: 'Ура! Дякуємо! Ми зв’яжемося з вами для підтвердження запису.',
    no: 'Немає вільних годин',
    info_t: 'Правила запису',
    ok_btn: 'Зрозуміло',
    q: 'Запис доступний щонайменше за 4 години до початку заняття. Усі години вказано за часовим поясом Europe/Oslo.',
    min_short: '60 хв'
  },
  ru: {
    tag: 'персональные занятия',
    n0: 'Главная',
    n1: 'Записаться',
    n2: 'Календарь времени',
    n3: 'Запись в три шага',
    n4: 'Преимущества',
    open_t: 'Запись открыта',
    open_s: 'Онлайн или очно · 60 мин',
    pick_h: 'Выбрать время',
    kicker: 'Зимний набор 2026',
    h1: 'Учись легко и создавай <em>крутые проекты</em>',
    sub: 'Выбирай удобный день в календаре, находи свободный час и приходи на первый увлекательный урок!',
    chip60: '60 мин',
    ct: 'Индивидуальные занятия',
    nx: 'Выбранное время',
    join: 'Записаться',
    pick: 'Выберите время',
    y1: 'Календарь времени',
    y2: 'Как записаться',
    mode: 'Онлайн или очно',
    co: 'Стоимость',
    per: 'за час · 60 мин',
    s1: 'свободных дней / 26 недель',
    cc: 'Календарь свободного времени',
    cs: 'Наведите на день для быстрого просмотра',
    lf: 'Свободно',
    lp: 'Частично',
    lb: 'Занято',
    lo: 'Выходной',
    note: 'Все часы указаны по Europe/Oslo. Запись доступна минимум за 4 часа до занятия.',
    pt: 'Выбор времени',
    sl: 'Начало занятия',
    fr: 'свободно',
    du: 'Длительность',
    dv: '60 минут',
    book: 'Записаться на',
    hint: 'Для записи нужны имя и номер телефона',
    ben_k: 'Преимущества обучения',
    ben_t: 'Почему дети и ученики обожают kuruma.',
    b1: 'Максимум практики',
    b1d: 'Каждое занятие строится на реальных играх и задачах без скучной теории — результат ощутим уже с первого урока!',
    b2: 'Персональный план',
    b2d: 'Программа адаптируется под твой уровень, интересы и комфортный темп — учиться всегда интересно.',
    b3: 'Видимый прогресс',
    b3d: 'Чёткие шаги, дружеская поддержка и собственные мини-проекты, которыми хочется гордиться.',
    stt: 'Запись в три шага',
    a1: 'Выберите день',
    a1d: 'Цвета подскажут, где есть свободные часы.',
    a2: 'Выберите время',
    a2d: 'Нажмите на удобное свободное время.',
    a3: 'Подтвердите',
    a3d: 'Оставьте имя и номер телефона.',
    mt: 'Новая запись',
    m_eye: 'ПОДТВЕРЖДЕНИЕ',
    m_sub: 'Проверьте дату и укажите, как с вами связаться.',
    m_price: 'Цена за занятие',
    m_fmt: 'Формат занятия',
    fmt_on: 'Онлайн',
    fmt_on_s: 'Видеосвязь',
    fmt_off: 'Очно',
    fmt_off_s: 'Встреча на месте',
    loc_t: 'Место проведения',
    loc_open: 'Открыть в Google Maps',
    loc_note: 'Карта Google загружается после выбора очного занятия.',
    send: 'Подтвердить запись',
    nm: 'Ваше имя',
    nm_p: 'Как к вам обращаться?',
    ph: 'Номер телефона',
    ph_p: '+47',
    m_top: 'Тема занятия (необязательно)',
    m_top_p: 'Что хотите изучить?',
    m_com: 'Комментарий (необязательно)',
    m_com_p: 'Пожелания к занятию',
    m_mail: 'Электронная почта для подтверждения (необязательно)',
    m_note: 'Контактные данные нужны для записи и связи по поводу занятия.',
    ok: 'Ура! Спасибо! Мы свяжемся с вами для подтверждения записи.',
    no: 'Нет свободных часов',
    info_t: 'Правила записи',
    ok_btn: 'Понятно',
    q: 'Запись доступна минимум за 4 часа до начала занятия. Все часы указаны по часовому поясу Europe/Oslo.',
    min_short: '60 мин'
  }
};

const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
let L = 'uk';
let langGen = 0;

const t = k => (T[L] && T[L][k]) || T.uk[k] || '';
const loc = () => (L === 'uk' ? 'uk-UA' : 'ru-RU');

/* ===== SLOW & SMOOTH LETTER-SCANNING TRANSLATION ENGINE WITH LIGHT BLUR ===== */
const GLYPHS = 'АВЕКМНОРСТУХІЇЄабвгдежзиклмнопрстуфхцчшщ';
const escapeHTML = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function tokenizeRich(html) {
  const parts = [];
  const rx = /(<em>.*?<\/em>)/g;
  let last = 0;
  let m;
  while ((m = rx.exec(html)) !== null) {
    if (m.index > last) parts.push({ text: html.slice(last, m.index), em: false });
    parts.push({ text: m[1].slice(4, -5), em: true });
    last = rx.lastIndex;
  }
  if (last < html.length) parts.push({ text: html.slice(last), em: false });
  return parts;
}

function scanAnimateElement(el, targetHTML, delay, gen) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.innerHTML = targetHTML;
    return;
  }
  const fromText = el.textContent || '';
  const parts = tokenizeRich(targetHTML);
  const targetPlain = parts.map(p => p.text).join('');
  const totalLen = Math.max(targetPlain.length, 1);
  // Slower, smoother duration (460ms to 840ms)
  const duration = Math.min(840, Math.max(460, 360 + totalLen * 7.2));
  const tStart = performance.now() + delay;

  el.classList.add('i18n-scanning');

  function step(now) {
    if (gen !== langGen) {
      el.classList.remove('i18n-scanning');
      return;
    }
    if (now < tStart) {
      requestAnimationFrame(step);
      return;
    }
    const p = Math.min(1, (now - tStart) / duration);
    const eased = 1 - Math.pow(1 - p, 2.3);
    const locked = Math.floor(eased * totalLen);
    const scanBand = 2;

    if (p >= 1) {
      el.innerHTML = targetHTML;
      el.classList.remove('i18n-scanning');
      return;
    }

    let out = '';
    let idx = 0;
    for (const seg of parts) {
      if (seg.em) out += '<em>';
      for (let i = 0; i < seg.text.length; i++, idx++) {
        const ch = seg.text[i];
        if (ch === ' ' || ch === '·' || ch === '—') {
          out += ch;
        } else if (idx < locked) {
          out += escapeHTML(ch);
        } else if (idx < locked + scanBand) {
          const g = GLYPHS[(Math.floor(now / 52) + idx * 7) % GLYPHS.length];
          out += `<span class="scan-ch">${g}</span>`;
        } else {
          const oldCh = fromText[idx];
          out += oldCh ? escapeHTML(oldCh) : escapeHTML(ch);
        }
      }
      if (seg.em) out += '</em>';
    }
    el.innerHTML = out;
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function setLang(l, animate = true) {
  if (animate && l === L) return;
  L = l;
  langGen++;
  const myGen = langGen;
  document.documentElement.lang = l;

  const sw = $('#langSwitch');
  if (sw) {
    sw.dataset.lang = l;
    sw.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  }

  const nodes = [...document.querySelectorAll('[data-i]')];
  nodes.forEach((el, idx) => {
    const val = t(el.dataset.i);
    if (animate) {
      scanAnimateElement(el, val, Math.min(idx * 22, 240), myGen);
    } else {
      el.innerHTML = val;
    }
  });

  document.querySelectorAll('[data-p]').forEach(el => {
    el.placeholder = t(el.dataset.p);
  });

  const dl = $('#dl');
  if (dl) {
    dl.innerHTML = ['Пн', '', 'Ср', '', 'Пт', '', l === 'uk' ? 'Нд' : 'Вс']
      .map(x => `<span>${x}</span>`)
      .join('');
  }

  if (typeof hideCloudTip === 'function') hideCloudTip();
  if (typeof draw === 'function') draw();
  if (typeof panel === 'function') panel();
}
