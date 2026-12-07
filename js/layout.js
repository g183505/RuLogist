/* RuLogist — каркас: монограмма в шапке + фавикон, переключатель названия и логотипа, диагностика */
(function () {
  let ROOT;
  const cs = document.currentScript;
  if (cs && cs.src) ROOT = new URL('../', cs.src).href;
  else ROOT = new URL((document.body.dataset.root === '..') ? '../' : './', location.href).href;
  const b = ROOT;
  const page = document.body.dataset.page || '';
  const DEBUG = /[?&]debug/.test(location.search);

  let fav = document.querySelector('link[rel="icon"]');
  if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
  fav.type = 'image/png';
  fav.href = ROOT + 'assets/img/logo-icon.png';

  const I = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    shield: '<path d="M12 22s8-3.6 8-10V5.5L12 2 4 5.5V12c0 6.4 8 10 8 10Z"/><path d="M9 11.5l2 2 4-4"/>',
    truck: '<rect x="1" y="6" width="14" height="10" rx="1"/><path d="M15 9h4l3 3v4h-7"/><circle cx="6" cy="18.5" r="2"/><circle cx="18" cy="18.5" r="2"/>',
    train: '<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 13h.01M15 13h.01M7 22l2-3M17 22l-2-3"/>',
    plane: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/>',
    ship: '<path d="M4 14l2 6h12l2-6-8-2-8 2Z"/><path d="M7 14v-4h4v4M11 14V8h4v6"/>',
    yuan: '<circle cx="12" cy="12" r="9"/><path d="M9 8l3 4 3-4M12 12v5M9.5 13h5M9.5 15.5h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    warehouse: '<path d="M3 21V9l9-6 9 6v12"/><path d="M7 21v-8h10v8M7 17h10"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z"/>',
    play: '<path d="M8 5v14l11-7Z"/>',
    tg: '<path d="M22 3 2 11l6 2.5L10 20l3-4 5 3.5L22 3Z"/>',
    wa: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 6h6M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01M9 19h.01M12 19h.01M15 19h.01"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 4 9 15 15 0 0 1-4 9 15 15 0 0 1-4-9 15 15 0 0 1 4-9Z"/>'
  };
  const icon = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || I.box}</svg>`;

  /* ---------- ПЕРЕКЛЮЧАТЕЛЬ НАЗВАНИЯ + ЛОГОТИПА ---------- */
  const BRAND_TEST = /RuLogist|РуЛогист/;
  const BRAND_RE = /(RuLogist|РуЛогист)/g;
  const BRAND_LOGO = { ru: 'assets/img/logo.png', en: 'assets/img/logo-en.png' };
  let brandLang = 'en';
  try { brandLang = localStorage.getItem('rl-brand') || 'en'; } catch (x) {}
  const brandText = () => brandLang === 'ru' ? 'РуЛогист' : 'RuLogist';
  const brandLogoSrc = () => ROOT + (brandLang === 'ru' ? BRAND_LOGO.ru : BRAND_LOGO.en);
  function syncBrandImages() {
    document.querySelectorAll('.hero-h1-logo img').forEach(img => {
      img.onerror = () => { if (img.dataset.fb !== '1') { img.dataset.fb = '1'; img.src = ROOT + 'assets/img/logo.png'; } };
      img.dataset.fb = '';
      img.src = brandLogoSrc();
    });
  }
  function brandify(root) {
    if (!root || (root.nodeType !== 1 && root.nodeType !== 9)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!BRAND_TEST.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        const p = n.parentElement;
        if (!p || p.closest('.brand') || /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|TITLE|NOSCRIPT|CANVAS|VIDEO|AUDIO|IFRAME)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      if (!n.parentNode) return;
      const text = n.nodeValue, frag = document.createDocumentFragment();
      let last = 0, m;
      BRAND_RE.lastIndex = 0;
      while ((m = BRAND_RE.exec(text))) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const s = document.createElement('span');
        s.className = 'brand';
        s.title = 'Нажмите, чтобы переключить название: RuLogist / РуЛогист';
        s.textContent = brandText();
        frag.appendChild(s);
        last = m.index + m[0].length;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }
  /* Логотип справа от заголовка на всех страницах с hero/hero-lite */
  function injectHeroLogos() {
    /* Страницы услуг (uslugi/*.html) — без картинки; «Все услуги» и остальные — с картинкой фиксированного размера */
    if (document.body.dataset.root === '..') return;
    const LOGO_BOX = 'flex:0 0 auto;width:230px;height:130px;margin-left:auto;display:block';
    const LOGO_IMG = 'display:block;width:100%;height:100%;object-fit:contain;border-radius:14px;background:#fff;box-shadow:0 14px 40px rgba(0,0,0,.3)';
    document.querySelectorAll('.hero h1, .hero-lite h1').forEach(h1 => {
      let wrap = h1.querySelector('.hero-h1-logo');
      if (!wrap) {
        const text = document.createElement('span');
        text.style.cssText = 'flex:0 1 auto;min-width:0';
        while (h1.firstChild) text.appendChild(h1.firstChild);
        h1.appendChild(text);
        wrap = document.createElement('span');
        wrap.className = 'hero-h1-logo';
        const img = document.createElement('img');
        img.alt = 'RuLogist';
        wrap.appendChild(img);
        h1.appendChild(wrap);
      }
      wrap.style.cssText = LOGO_BOX;
      const img = wrap.querySelector('img');
      if (img) img.style.cssText = LOGO_IMG;
      h1.style.maxWidth = 'none';
      h1.style.display = 'flex';
      h1.style.alignItems = 'center';
      h1.style.gap = '24px';
    });
    syncBrandImages();
  }
  document.addEventListener('DOMContentLoaded', injectHeroLogos);

  /* ---------- ШАПКА ---------- */
  const subLinks = SERVICES.map(s => `<a href="${b}uslugi/${s.id}.html">${icon(s.icon)}${s.menu}</a>`).join('') + `<a class="all" href="${b}uslugi.html">${icon('arrow')}Все услуги</a>`;
  const nav = MENU.map(m => {
    const act = m.k === page ? ' class="act"' : '';
    if (m.sub) return `<li class="has-sub"><a href="${b}${m.h}"${act}>${m.t}${icon('chev')}</a><div class="sub">${subLinks}</div></li>`;
    return `<li><a href="${b}${m.h}"${act}>${m.t}</a></li>`;
  }).join('');
  document.body.insertAdjacentHTML('afterbegin', `
  <div class="topbar"><div class="container tb-in">
    <span>${icon('pin')}${SITE.addr}</span>
    <span class="tb-hours">${icon('clock')}${SITE.hours}</span>
    <span class="tb-soc"><a href="${SITE.tg}" target="_blank" rel="noopener">${icon('tg','fill')}Telegram</a><a href="${SITE.wa}" target="_blank" rel="noopener">${icon('wa')}WhatsApp</a><a href="mailto:${SITE.email}">${icon('mail')}${SITE.email}</a></span>
  </div></div>
  <header id="hdr"><div class="container hdr-in">
    <div class="logo-wrap">
      <a class="logo" href="${b}index.html"><img src="${b}assets/img/logo-icon.png" alt="RuLogist — логотип"></a>
    </div>
    <nav class="nav" id="nav">
      <ul class="nav-list">${nav}</ul>
      <div class="nav-contacts"><a href="${SITE.phoneHref}">${SITE.phone}</a><a href="mailto:${SITE.email}">${SITE.email}</a><p>${SITE.hours}</p></div>
    </nav>
    <div class="hdr-r">
      <div class="hdr-phone"><a href="${SITE.phoneHref}">${SITE.phone}</a><br><button class="linklike" data-modal="callback">Заказать звонок</button></div>
      <button class="btn sm hdr-cta" data-modal="calc">Рассчитать доставку</button>
      <button id="burger" aria-label="Открыть меню"><span></span><span></span><span></span></button>
    </div>
  </div></header>`);

  /* ---------- ФУТЕР ---------- */
  const year = new Date().getFullYear();
  document.body.insertAdjacentHTML('beforeend', `
  <footer><div class="container">
    <div class="f-grid">
      <div class="f-col">
        <a class="f-logo" href="${b}index.html"><img src="${b}assets/img/logo.png" alt="RuLogist"></a>
        <p>Международная транспортная компания. «Белая» доставка грузов из Китая по всей России: выкуп, логистика, таможня — в одном окне.</p>
        <div class="f-soc"><a href="${SITE.tg}" target="_blank" rel="noopener" aria-label="Telegram">${icon('tg','fill')}</a><a href="${SITE.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('wa')}</a><a href="mailto:${SITE.email}" aria-label="Почта">${icon('mail')}</a></div>
      </div>
      <div class="f-col"><p class="f-head">Услуги</p><ul class="f-links">${SERVICES.map(s => `<li><a href="${b}uslugi/${s.id}.html">${s.menu}</a></li>`).join('')}</ul></div>
      <div class="f-col"><p class="f-head">Компания</p><ul class="f-links">
        <li><a href="${b}o-kompanii.html">О компании</a></li><li><a href="${b}resheniya.html">Отраслевые решения</a></li><li><a href="${b}kachestvo.html">Качество</a></li><li><a href="${b}novosti.html">Новости</a></li><li><a href="${b}faq.html">FAQ</a></li><li><a href="${b}guide.html">Гайд по импорту</a></li><li><a href="${b}kontakty.html">Контакты</a></li></ul></div>
      <div class="f-col"><p class="f-head">Контакты</p>
        <div class="row">${icon('phone')}<span><a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="${SITE.phone2Href}">${SITE.phone2}</a></span></div>
        <div class="row">${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></div>
        <div class="row">${icon('pin')}<span>${SITE.addr}</span></div>
        <div class="row">${icon('clock')}<span>${SITE.hours}</span></div></div>
    </div>
    <div class="f-bottom"><span>© ${year} ООО «РуЛогист». Все права защищены.</span><span>ИНН ${SITE.inn} · ОГРН ${SITE.ogrn}</span><a href="${b}politika.html">Политика конфиденциальности</a></div>
  </div></footer>`);

  /* ---------- ФОРМЫ ---------- */
  const consent = `<label class="consent"><input type="checkbox" required><span>Нажимая кнопку, я даю согласие на обработку персональных данных в соответствии с <a href="${b}politika.html" target="_blank">политикой конфиденциальности</a></span></label>`;
  const hp = '<div class="hp" aria-hidden="true"><input type="text" name="_honey" tabindex="-1" autocomplete="off"></div>';
  const fld = (label, inner) => `<div class="field"><label>${label}</label>${inner}</div>`;
  function formHTML(kind) {
    if (kind === 'calc') return `<form class="form" data-form="calc"><h3>Расчёт стоимости доставки</h3><p class="f-sub">Перезвоним в течение 15 минут в рабочее время и пришлём КП.</p>${hp}
      <div class="f-2">${fld('Откуда', `<select name="from"><option>Гуанчжоу</option><option>Иу</option><option>Фошань</option><option>Шэньчжэнь</option><option>Шанхай</option><option>Другой город Китая</option></select>`)}${fld('Куда', `<input name="to" placeholder="Город в России" required>`)}</div>
      <div class="f-2">${fld('Вес, кг', `<input name="weight" type="number" min="1" placeholder="Например, 500" required>`)}${fld('Объём, м³ (если знаете)', `<input name="volume" type="number" step="0.1" min="0" placeholder="Например, 2.5">`)}</div>
      <div class="f-2">${fld('Ваше имя', `<input name="name" placeholder="Иван" required>`)}${fld('Телефон', `<input name="phone" type="tel" placeholder="+7 (___) ___-__-__" required>`)}</div>
      ${fld('E-mail', `<input name="email" type="email" placeholder="you@company.ru">`)}${consent}
      <button class="btn wide" type="submit">${icon('calc')}Рассчитать стоимость</button></form>`;
    if (kind === 'callback') return `<form class="form" data-form="callback">${hp}
      ${fld('Ваше имя', `<input name="name" placeholder="Иван" required>`)}${fld('Телефон', `<input name="phone" type="tel" placeholder="+7 (___) ___-__-__" required>`)}${consent}
      <button class="btn wide" type="submit">${icon('phone')}Жду звонка</button></form>`;
    if (kind === 'guide') return `<form class="form" data-form="guide"><h3>Получить гайд бесплатно</h3><p class="f-sub">PDF придёт на почту в течение 5 минут.</p>${hp}
      ${fld('Ваше имя', `<input name="name" placeholder="Иван" required>`)}${fld('E-mail', `<input name="email" type="email" placeholder="you@company.ru" required>`)}${consent}
      <button class="btn wide" type="submit">${icon('doc')}Получить гайд</button></form>`;
    return `<form class="form" data-form="contact"><h3>Оставить заявку</h3><p class="f-sub">Ответим в течение часа в рабочее время.</p>${hp}
      ${fld('Тема обращения', `<select name="topic">${SERVICES.map(s => `<option>${s.menu}</option>`).join('')}<option>Предложение о сотрудничестве</option><option>Другое</option></select>`)}
      <div class="f-2">${fld('Ваше имя', `<input name="name" placeholder="Иван" required>`)}${fld('Телефон', `<input name="phone" type="tel" placeholder="+7 (___) ___-__-__" required>`)}</div>
      ${fld('E-mail', `<input name="email" type="email" placeholder="you@company.ru">`)}
      ${fld('Сообщение', `<textarea name="message" placeholder="Опишите груз: товар, вес, объём, город доставки"></textarea>`)}${consent}
      <button class="btn wide" type="submit">${icon('arrow')}Отправить заявку</button></form>`;
  }

  /* ---------- МОДАЛКИ / COOKIE / ПЛАВАЮЩИЕ КНОПКИ ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <div class="modal" id="m-calc"><div class="modal__box"><button class="modal__x" data-close>${icon('x')}</button>${formHTML('calc')}</div></div>
  <div class="modal" id="m-callback"><div class="modal__box"><button class="modal__x" data-close>${icon('x')}</button><p class="modal__title">Заказать обратный звонок</p><p class="modal__sub">Перезвоним в течение 15 минут в рабочее время.</p>${formHTML('callback')}</div></div>
  <div class="modal" id="m-news"><div class="modal__box"><button class="modal__x" data-close>${icon('x')}</button><div id="news-body"></div></div></div>
  <div class="modal" id="m-video"><div class="modal__box wide"><button class="modal__x" data-close>${icon('x')}</button><p class="modal__title">Видео о компании</p><div id="video-body"></div></div></div>
  <div class="cookie" id="cookie"><span>Мы используем файлы cookie, чтобы сайт работал удобнее. Подробности — в <a href="${b}politika.html">политике конфиденциальности</a>.</span><button class="btn sm" id="cookieOk">Принять</button></div>
  <div class="floaters">
    <a class="fl-btn tg" href="${SITE.tg}" target="_blank" rel="noopener" aria-label="Telegram">${icon('tg','fill')}</a>
    <a class="fl-btn wa" href="${SITE.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('wa')}</a>
    <a class="fl-btn ph2" href="${SITE.phoneHref}" aria-label="Позвонить">${icon('phone')}</a>
    <button class="fl-btn top" id="toTop" aria-label="Наверх">${icon('arrow')}</button>
  </div>
  <div id="toasts"></div>`);

  /* ---------- API ---------- */
  const toast = t => {
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = t;
    document.getElementById('toasts').appendChild(el); setTimeout(() => el.remove(), 4500);
  };
  const openModal = id => {
    const m = document.getElementById('m-' + id); if (!m) return;
    if (id === 'video') {
      const wrap = document.getElementById('video-body');
      wrap.innerHTML = '<video id="aboutVideo" controls playsinline preload="metadata" style="width:100%"></video>';
      const v = wrap.querySelector('video');
      v.addEventListener('error', () => {
        wrap.innerHTML = '<p class="modal__sub">Файл ролика не найден или не воспроизводится.<br><br>Ожидаемый путь:<br><b>' + ROOT + 'assets/video/about.mp4</b><br><br>Проверьте: 1) имя файла (Windows может скрывать расширения — получается about.mp4.mp4); 2) что файл лежит именно в assets/video; 3) кодек видео H.264 (MP4).</p>';
      });
      v.src = ROOT + 'assets/video/about.mp4';
    }
    m.classList.add('open'); document.body.style.overflow = 'hidden';
  };
  const closeModals = () => {
    document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open'));
    const v = document.getElementById('aboutVideo'); if (v) v.pause();
    document.body.style.overflow = '';
  };
  window.RU = { b, ROOT, icon, formHTML, toast, openModal, closeModals };

  /* ---------- СОБЫТИЯ ---------- */
  document.addEventListener('click', e => {
    const br = e.target.closest('.brand, .hero-h1-logo img');
    if (br) {
      brandLang = brandLang === 'ru' ? 'en' : 'ru';
      try { localStorage.setItem('rl-brand', brandLang); } catch (x) {}
      document.querySelectorAll('.brand').forEach(s => s.textContent = brandText());
      syncBrandImages();
      return;
    }
    const o = e.target.closest('[data-modal]'); if (o) { openModal(o.dataset.modal); return; }
    if (e.target.closest('[data-close]') || e.target.classList.contains('modal')) { closeModals(); return; }
    if (e.target.closest('#burger')) { document.body.classList.toggle('nav-open'); return; }
    const sub = e.target.closest('.has-sub > a');
    if (sub && window.innerWidth <= 860) { e.preventDefault(); sub.parentElement.classList.toggle('open'); return; }
    if (e.target.closest('.nav a')) document.body.classList.remove('nav-open');
    if (e.target.closest('#cookieOk')) { try { localStorage.setItem('rl-cookie', '1'); } catch (x) {} document.getElementById('cookie').classList.remove('show'); return; }
    if (e.target.closest('#toTop')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const s = e.target.closest('[data-slide]');
    if (s) { const tr = document.getElementById(s.dataset.slide); if (tr && tr.firstElementChild) tr.scrollBy({ left: (+s.dataset.dir) * (tr.firstElementChild.offsetWidth + 20), behavior: 'smooth' }); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModals(); document.body.classList.remove('nav-open'); } });
  window.addEventListener('scroll', () => {
    document.getElementById('hdr').classList.toggle('scrolled', scrollY > 10);
    document.getElementById('toTop').classList.toggle('show', scrollY > 600);
  }, { passive: true });
  try { if (!localStorage.getItem('rl-cookie')) document.getElementById('cookie').classList.add('show'); } catch (x) {}

  /* ---------- ОТПРАВКА ФОРМ ---------- */
  document.addEventListener('submit', async e => {
    const f = e.target.closest('form[data-form]'); if (!f) return;
    e.preventDefault();
    if (!f.reportValidity()) return;
    const data = Object.fromEntries(new FormData(f).entries());
    if (data._honey) return;
    const btn = f.querySelector('[type=submit]'), label = btn.innerHTML;
    btn.disabled = true; btn.textContent = 'Отправляем…';
    const demo = !SITE.formEndpoint; let ok = true;
    if (!demo) {
      try {
        const ep = /^https?:/i.test(SITE.formEndpoint) ? SITE.formEndpoint : new URL(SITE.formEndpoint, ROOT).href;
        const fs = ep.includes('formsubmit.co');
        const r = await fetch(ep, {
          method: 'POST',
          headers: fs ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: fs ? JSON.stringify({ ...data, _subject: 'Заявка с сайта RuLogist (' + f.dataset.form + ')', _captcha: 'false', _template: 'table' }) : new URLSearchParams(data)
        });
        ok = r.ok;
      } catch (x) { ok = false; }
    }
    if (ok) {
      f.innerHTML = `<div class="f-success">${icon('check')}<h3>Спасибо за заявку!</h3><p>Менеджер свяжется с вами в ближайшее время.${demo ? '<br><br><b>Демо-режим:</b> данные не отправлены на сервер. Подключите обработчик форм — см. инструкцию к сайту.' : ''}</p></div>`;
      toast(demo ? 'Форма работает в демо-режиме' : 'Заявка отправлена!');
    } else { btn.disabled = false; btn.innerHTML = label; toast('Не удалось отправить. Позвоните нам: ' + SITE.phone); }
  });

  /* ---------- НАЗВАНИЕ ВО ВСЁМ ТЕЛЕ + СЛЕЖЕНИЕ ЗА НОВЫМ КОНТЕНТОМ ---------- */
  brandify(document.body);
  new MutationObserver(ms => {
    ms.forEach(mu => mu.addedNodes.forEach(nd => {
      if (nd.nodeType === 1) brandify(nd);
      else if (nd.nodeType === 3 && nd.parentElement && !nd.parentElement.closest('.brand')) brandify(nd.parentElement);
    }));
  }).observe(document.body, { childList: true, subtree: true });

  /* ---------- ДИАГНОСТИКА ФАЙЛОВ ---------- */
  const files = ['assets/img/logo.png', 'assets/img/logo-en.png', 'assets/img/logo-icon.png', 'assets/img/hero.jpg', 'assets/img/about.jpg', 'assets/img/warehouse.jpg'];
  SERVICES.forEach(s => { const p = 'assets/img/' + s.img; if (!files.includes(p)) files.push(p); });
  let panel = null;
  if (DEBUG) {
    panel = document.createElement('div'); panel.id = 'ru-debug';
    panel.innerHTML = '<b>Диагностика файлов RuLogist</b><div class="rd-root">Корень сайта: ' + ROOT + '</div>' +
      files.map(p => '<div class="rd-row" data-f="' + p + '">… ' + p + '</div>').join('') +
      '<div class="rd-row" data-f="assets/video/about.mp4">… assets/video/about.mp4</div>' +
      '<div class="rd-hint">❌ = файл не найден. Частые причины: двойное расширение (train.jpg.jpg — Windows скрывает расширения), другой регистр имени (Train.jpg), файл не в той папке. Исправьте и обновите страницу (Ctrl+F5).</div>' +
      '<button class="rd-x" type="button">Закрыть</button>';
    document.body.appendChild(panel);
    panel.querySelector('.rd-x').addEventListener('click', () => panel.remove());
  }
  function mark(p, ok, extra) {
    if (!ok) console.warn('[RuLogist] НЕ НАЙДЕН файл: ' + ROOT + p);
    if (!panel) return;
    const row = panel.querySelector('[data-f="' + p + '"]');
    if (row) { row.className = 'rd-row ' + (ok ? 'ok' : 'bad'); row.textContent = (ok ? 'OK ' : 'НЕТ ') + p + (extra ? ' ' + extra : '') + (ok ? '' : ' -> ожидался: ' + ROOT + p); }
  }
  files.forEach(p => { const im = new Image(); im.onload = () => mark(p, true); im.onerror = () => mark(p, false); im.src = ROOT + p; });
  (function () {
    const p = 'assets/video/about.mp4', v = document.createElement('video');
    v.preload = 'metadata'; v.muted = true;
    let done = false;
    v.onloadedmetadata = () => { done = true; mark(p, true, '(читается, ' + Math.round(v.duration || 0) + ' c)'); };
    v.onerror = () => { done = true; mark(p, false); };
    setTimeout(() => { if (!done) mark(p, false, '(нет ответа 12 с)'); }, 12000);
    v.src = ROOT + p;
  })();
})();