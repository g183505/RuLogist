/* RuLogist — рендер блоков v2: фото в новостях и кейсах, встроенный видеоплеер */
(function () {
  const { b, icon, formHTML } = window.RU;
  const NEWS_IMGS = ['warehouse.jpg', 'truck.jpg', 'warehouse.jpg', 'train.jpg', 'china.jpg', 'hands.jpg'];
  const CASE_IMGS = ['truck.jpg', 'train.jpg', 'ship.jpg', 'hands.jpg', 'china.jpg', 'plane.jpg'];
  const head = (over, title, lead = '') => `<div class="s-head rv"><p class="overline">${over}</p><h2>${title}</h2>${lead ? `<p class="s-lead">${lead}</p>` : ''}</div>`;
  const sec = (cls, inner) => `<section class="section ${cls}"><div class="container">${inner}</div></section>`;
  const slider = (id, inner) => `<div class="slider"><div class="track" id="${id}">${inner}</div><div class="s-ctrl"><button class="s-btn" data-slide="${id}" data-dir="-1" aria-label="Назад">${icon('arrow', 'rot')}</button><button class="s-btn" data-slide="${id}" data-dir="1" aria-label="Вперёд">${icon('arrow')}</button></div></div>`;
  const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');

  const svcCard = s => `<a class="card svc-card rv" href="${b}uslugi/${s.id}.html">
    <div class="svc-cover ph" style="--ph:url('${b}assets/img/${s.img}')">${icon(s.icon)}</div>
    <div class="svc-body"><h3>${s.title}</h3><p>${s.short}</p>
    <div class="svc-meta"><span class="pill n">${s.term}</span><span class="pill o">${s.rate}</span></div>
    <span class="svc-link">Подробнее ${icon('arrow')}</span></div></a>`;

  const bServices = el => {
    const over = el.dataset.over || 'Услуги', title = el.dataset.title || 'Наши <em>направления</em>';
    const lead = el.dataset.lead || 'Полный цикл работы с Китаем: выберите услугу — или закажите доставку «под ключ», и мы сделаем всё сами.';
    return sec('alt', head(over, title, lead) + `<div class="grid g4">${SERVICES.map(svcCard).join('')}</div>`);
  };
  const bSteps = () => sec('', head('Этапы грузоперевозки', 'Как происходит <em>доставка</em>', 'Прозрачный процесс из 7 шагов — вы всегда знаете, где ваш груз.') +
    `<div class="steps">${STEPS.map((s, i) => `<div class="step rv"><div class="step-n">0${i + 1}</div><b>${s[0]}</b><p>${s[1]}</p></div>`).join('')}</div>`);
  const bAdv = () => sec('alt', head('Почему мы', 'Шесть причин работать <em>с RuLogist</em>') +
    `<div class="grid g3">${ADV.map((a, i) => `<div class="adv-card rv"><div class="adv-n">0${i + 1}</div><div><b>${a[0]}</b><p>${a[1]}</p></div></div>`).join('')}</div>`);
  const bPrices = s => !s.prices ? '' : sec('', head('Цены на доставку', 'Тарифы: <em>' + s.menu.toLowerCase() + '</em>') +
    `<div class="price-card rv"><table class="price-table"><tr><th>Тип товара / услуги</th><th>Срок</th><th>Ставка</th></tr>${s.prices.map(p => `<tr><td>${p[0]}</td><td>${p[1]}</td><td>${p[2]}</td></tr>`).join('')}</table></div><p class="price-note">⚠️ ${s.note} Тарифы в таблице — пример, замените на свои в файле js/data.js.</p>`);
  const bCalc = () => sec('alt calcsec', head('Форма заявки на расчёт', 'Узнайте стоимость <em>доставки</em>', 'Заполните заявку — специалист свяжется с вами в ближайшее время.') +
    `<div class="fs-grid"><div class="mgr-card rv"><div class="mgr-ava">${initials(SITE.manager.name)}</div><b>${SITE.manager.name}</b><span>${SITE.manager.role}</span><a class="mgr-phone" href="${SITE.phoneHref}">${SITE.manager.phone}</a><div class="mgr-note">${icon('clock')}Перезвоним за 15 минут</div></div>${formHTML('calc')}</div>`);
  const bForm = () => sec('formsec', `<div class="fs-grid"><div class="rv">${head('Свяжитесь с нами', 'Обсудим вашу <em>поставку?</em>')}
    <div class="fs-note">Обращаем внимание: мы работаем только с юридическими лицами и ИП, перевозим коммерческие грузы и не перевозим личные вещи.</div>
    <div class="fs-contacts"><a class="big" href="${SITE.phoneHref}">${SITE.phone}</a><a class="big" href="${SITE.phone2Href}">${SITE.phone2}</a>
    <div class="row">${icon('mail')}<a href="mailto:${SITE.sales}">${SITE.sales}</a></div>
    <div class="row">${icon('pin')}${SITE.addr}</div><div class="row">${icon('clock')}${SITE.hours}</div></div></div>${formHTML('contact')}</div>`);
  const bAbout = () => sec('', `<div class="about-grid"><div class="rv">${head('О компании', 'RuLogist — ваш партнёр <em>в Китае</em>')}
    <p>RuLogist — международная транспортная компания, специализирующаяся на «белой» доставке грузов из Китая по всей России. Головной офис находится в Москве, собственные офисы и склады работают в Гуанчжоу и Иу, транзитный филиал — во Владивостоке.</p>
    <p>Мы закрываем весь цикл внешнеэкономической сделки: поиск и проверка поставщика, выкуп товара, оплата в юанях, международная логистика, таможенное оформление и доставка до двери — по одному договору и с фиксированной ставкой.</p>
    <div class="chips"><span class="chip hot">${icon('pin')}Москва — штаб-квартира</span>${['Подольск', 'Владивосток', 'Санкт-Петербург', 'Екатеринбург', 'Новосибирск', 'Казань', 'Краснодар'].map(c => `<span class="chip">${c}</span>`).join('')}<span class="chip hot">${icon('globe')}Гуанчжоу</span><span class="chip hot">${icon('globe')}Иу</span></div></div>
    <div class="about-ph ph rv" style="--ph:url('${b}assets/img/about.jpg')"><div class="badge-float">${icon('warehouse')}<div><b>18 000 м²</b><span>собственных складов</span></div></div></div></div>`);
  const bMission = () => sec('alt', head('Миссия и сервисы', 'Три опоры <em>нашего сервиса</em>', 'Наша миссия — сделать импорт из Китая простым, легальным и предсказуемым для российского бизнеса.') +
    `<div class="grid g3">
    <div class="card mission-card rv">${icon('search')}<h3>Выкуп и оплата</h3><p>Байеры в Китае найдут и проверят поставщика, выкупят товар и проведут оплату в юанях с полным пакетом документов.</p><a class="svc-link" href="${b}uslugi/bayery.html">Подробнее ${icon('arrow')}</a></div>
    <div class="card mission-card rv">${icon('truck')}<h3>Доставка «от двери до двери»</h3><p>Забор груза у поставщика, консолидация, международная перевозка авто, ЖД, морем или авиа и последняя миля до вашего склада.</p><a class="svc-link" href="${b}uslugi/avto.html">Подробнее ${icon('arrow')}</a></div>
    <div class="card mission-card rv">${icon('doc')}<h3>Таможня под ключ</h3><p>Официальный выпуск через партнёра-таможенного представителя: ДТ, пошлины, разрешительные документы, ЭДО.</p><a class="svc-link" href="${b}uslugi/tamozhnya.html">Подробнее ${icon('arrow')}</a></div></div>`);
  const bTeam = () => {
    const cities = Object.keys(TEAM);
    const cards = c => TEAM[c].map(p => `<div class="card team-card"><div class="avatar">${initials(p[0])}</div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('');
    return sec('', head('Наша команда', 'Успех бизнеса — <em>это люди</em>', 'Специалисты со свободным владением китайским и русским языками — в России и Китае.') +
      `<div class="tabs">${cities.map((c, i) => `<button class="tab${i ? '' : ' act'}" data-city="${c}">${c}</button>`).join('')}</div>` + slider('team-track', cards(cities[0])));
  };
  const bStats = () => `<section class="section stats"><div class="container">
    ${head('Достижения', 'Цифры, за которыми <em>стоят грузы</em>').replace('overline', 'overline light')}
    <div class="grid g4">${STATS.map(s => `<div class="rv"><div class="stat-n"><span data-count="${s[0]}">0</span><i>${s[1]}</i></div><div class="stat-t">${s[2]}</div><div class="stat-d">${s[3]}</div></div>`).join('')}</div>
    <div class="stats-cards">${STATUS_CARDS.map(c => `<div class="mini-card rv"><h3>${c[0]}</h3><ul>${c[1].map(li => `<li>${icon('check')}<span>${li}</span></li>`).join('')}</ul></div>`).join('')}</div></div></section>`;
  const bHistory = () => sec('alt', head('Наша история', 'Путь <em>компании</em>') +
    `<div class="timeline">${HISTORY.map(h => `<div class="tl-item rv"><div class="tl-year">${h[0]}</div><p>${h[1]}</p></div>`).join('')}</div>`);
  const bTrust = () => {
    const pills = CLIENTS.map(c => `<span class="client-pill">${c}</span>`).join('');
    return sec('', head('Нам доверяют', 'Клиенты, которые <em>растут вместе с нами</em>', 'Малый, средний и крупный бизнес: селлеры маркетплейсов, оптовые компании, производства и розничные сети. Мы закрываем три главные потребности клиента — качественный сервис, экономичность и информированность.') +
      `<div class="marquee"><div class="m-row">${pills}${pills}</div></div>`);
  };
  const bReviews = () => sec('alt', head('Благодарственные письма', 'Что говорят <em>клиенты</em>') +
    slider('rev-track', REVIEWS.map(r => `<div class="card review-card"><div class="stars">${'<span>' + icon('star', 'fill') + '</span>'.repeat(5)}</div><p>«${r[2]}»</p><div><b>${r[0]}</b><br><span>${r[1]}</span></div></div>`).join('')));
  const bCerts = () => sec('', head('Наши компетенции', 'Документы и <em>гарантии</em>', 'Замените макеты сканами ваших документов (блок certs в js/main.js).') +
    slider('cert-track', CERTS.map(c => `<div class="cert-card"><div class="cert-doc"><div class="cd-t">${c[0]}</div><div class="cd-line w60"></div><div class="cd-line w80"></div><div class="cd-line"></div><div class="cd-line w80"></div><div class="cd-line w60"></div><div class="cert-seal">${icon('shield')}</div></div><p class="cert-cap">${c[0]}<br><small>${c[1]}</small></p></div>`).join('')));
  const bCases = () => sec('alt', head('Кейсы', 'Выполненные <em>доставки</em>', 'Примеры реальных задач с точными данными (демо — замените своими кейсами).') +
    `<div class="grid g3">${CASES.map((c, i) => `<div class="card case-card rv"><div class="case-cover ph" style="--ph:url('${b}assets/img/${CASE_IMGS[i % CASE_IMGS.length]}')"></div><div class="case-body"><div class="case-badges"><span class="pill">${c[1]}</span><span class="pill o">${c[2]}</span></div><div class="case-t">${c[0]}</div><div class="case-meta">${icon('clock')}${c[3]}</div><div class="case-rate">${c[4]}</div></div></div>`).join('')}</div>`);
  const bNews = () => sec('alt', head('Полезные статьи', 'Новости <em>компании</em>', 'Свежие новости и полезные материалы о логистике из Китая.') +
    `<div class="grid g3">${NEWS.map((n, i) => `<div class="card news-card rv" data-news="${n.id}"><div class="news-cover ph" style="--ph:url('${b}assets/img/${NEWS_IMGS[i % NEWS_IMGS.length]}')"><span class="news-tag">${n.tag}</span></div><div class="news-body"><span class="news-date">${n.date}</span><h3>${n.title}</h3><p>${n.excerpt}</p><span class="svc-link">Читать ${icon('arrow')}</span></div></div>`).join('')}</div>`);
  const bFaq = () => sec('alt', FAQ.map(c => `<div class="faq-cat"><h3>${icon(c.icon)}${c.cat}</h3>${c.items.map(i => `<div class="faq-item"><button class="faq-q" type="button">${i[0]}${icon('plus')}</button><div class="faq-a"><div class="faq-a-in"><div>${i[1]}</div></div></div></div>`).join('')}</div>`).join(''));
  const bIndustries = () => sec('alt', head('Отраслевые решения', 'Опыт в вашей <em>нише</em>', 'Знаем требования к документам и особенности перевозки товаров каждой категории.') +
    `<div class="grid g4">${INDUSTRIES.map(i => `<div class="card ind-card rv"><div class="ind-icon">${icon(i[0])}</div><h3>${i[1]}</h3><p>${i[2]}</p><div class="ind-note">${i[3]}</div></div>`).join('')}</div>`);
  const bOffices = () => sec('alt', head('Контакты', 'Офисы и <em>склады</em>') +
    `<div class="grid g3">${OFFICES.map(o => `<div class="card office-card rv"><h3>${o[0]}<span class="pill o">${o[1]}</span></h3><div class="off-row">${icon('pin')}<span>${o[2]}</span></div><div class="off-row">${icon('phone')}<span>${o[3]}</span></div><div class="off-row">${icon('mail')}<span>${o[4]}</span></div><div class="off-row">${icon('clock')}<span>${o[5]}</span></div></div>`).join('')}</div>`);
  const bQuality = () => sec('alt', head('Наши принципы', 'Качество — это <em>система</em>') +
    `<div class="grid g3">${QUALITY.map(q => `<div class="card mission-card rv">${icon(q[0])}<h3>${q[1]}</h3><p>${q[2]}</p></div>`).join('')}</div>`);
  const bVideo = () => sec('', `<div class="video-grid">
    <div class="video-wrap rv">
      <video class="video-inline" controls playsinline preload="metadata" poster="${b}assets/img/warehouse.jpg" src="${b}assets/video/about.mp4"></video>
      <div class="video-fallback ph" style="--ph:url('${b}assets/img/warehouse.jpg')" data-modal="video" hidden><div class="play-btn">${icon('play', 'fill')}</div><span>Смотреть видео о компании</span></div>
    </div>
    <div class="rv">${head('Видео о нас', 'RuLogist — <em>международная логистика</em>')}<p class="s-lead">Более 9 лет мы возим грузы из Китая и каждый год совершенствуем маршруты, склады и сервис. Что это дало клиентам:</p>
    <ul><li>${icon('check')}<span>Оптимизированные маршруты: высокая скорость при минимальной стоимости.</span></li><li>${icon('check')}<span>Собственные склады в Иу, Гуанчжоу и Москве общей площадью 18 000 м².</span></li><li>${icon('check')}<span>Официальный ввоз на контракт клиента или на наш контракт.</span></li><li>${icon('check')}<span>Личный кабинет с трекингом и документами по каждой поставке.</span></li></ul>
    <p style="margin-top:22px"><button class="btn" data-modal="calc">Заказать перевозку</button></p></div></div>`);
  const bOthers = cur => sec('', head('Другие услуги', 'Смотрите <em>также</em>') +
    `<div class="grid g3">${SERVICES.filter(s => s.id !== cur).slice(0, 3).map(svcCard).join('')}</div>`);
  const bService = el => {
    const s = SERVICES.find(x => x.id === el.dataset.service); if (!s) return '';
    return `<section class="hero-lite"><div class="container">
      <nav class="crumbs"><a href="${b}index.html">Главная</a><span>/</span><a href="${b}uslugi.html">Услуги</a><span>/</span>${s.menu}</nav>
      <p class="overline light">Услуги · Китай → Россия</p><h1>${s.h1}</h1><p class="hl-lead">${s.lead}</p>
      <button class="btn" data-modal="calc">Рассчитать стоимость</button>
      <div class="badges"><span class="badge">${icon('clock')}${s.term}</span><span class="badge">${icon('yuan')}${s.rate}</span><span class="badge">${icon('doc')}Полный пакет документов</span></div>
    </div></section>` +
    sec('', `<div class="about-grid"><div class="rv">${head('Об услуге', s.title)}${s.desc.map(p => `<p>${p}</p>`).join('')}
      <ul class="guide-list" style="margin-top:14px">${s.bullets.map(x => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul></div>
      <div class="about-ph ph rv" style="--ph:url('${b}assets/img/${s.img}')"></div></div>`) +
    bAdv() + bPrices(s) + bSteps() + bCalc() + bOthers(s.id);
  };

  const R = {
    chips: el => el.innerHTML = HERO_CHIPS.map(c => `<li>${icon(c[0])}${c[1]}</li>`).join(''),
    services: bServices, steps: bSteps, adv: bAdv, calcsec: bCalc, formsec: bForm, about: bAbout,
    mission: bMission, team: bTeam, stats: bStats, history: bHistory, trust: bTrust, reviews: bReviews,
    certs: bCerts, cases: bCases, news: bNews, faq: bFaq, industries: bIndustries, offices: bOffices,
    quality: bQuality, video: bVideo, service: bService
  };
  document.querySelectorAll('[data-r]').forEach(el => { const f = R[el.dataset.r]; if (f) el.innerHTML = f(el); });

  /* встроенное видео: если файл не найден — показываем постер с кнопкой */
  document.querySelectorAll('video.video-inline').forEach(v => {
    v.addEventListener('error', () => { v.hidden = true; const f = v.parentElement.querySelector('.video-fallback'); if (f) f.hidden = false; });
  });
  /* вкладки городов команды */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-city]'); if (!t) return;
    t.parentElement.querySelectorAll('.tab').forEach(x => x.classList.remove('act')); t.classList.add('act');
    const tr = document.getElementById('team-track');
    tr.innerHTML = TEAM[t.dataset.city].map(p => `<div class="card team-card"><div class="avatar">${p[0].split(' ').map(w => w[0]).slice(0, 2).join('')}</div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('');
    tr.scrollTo({ left: 0 });
  });
  /* FAQ */
  document.addEventListener('click', e => { const q = e.target.closest('.faq-q'); if (q) q.parentElement.classList.toggle('open'); });
  /* новости в модалке */
  document.addEventListener('click', e => {
    const n = e.target.closest('[data-news]'); if (!n) return;
    const a = NEWS.find(x => x.id == n.dataset.news); if (!a) return;
    document.getElementById('news-body').innerHTML = `<p class="modal__title">${a.title}</p><p class="news-modal-date">${a.date} · ${a.tag}</p><div class="news-modal-body">${a.body.map(p => `<p>${p}</p>`).join('')}</div>`;
    window.RU.openModal('news');
  });
  /* появление блоков */
  const rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
    rvs.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else rvs.forEach(el => el.classList.add('in'));
  /* счётчики */
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    const run = () => { const t0 = performance.now(), dur = 1500;
      const f = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('ru-RU'); if (p < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f); };
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: .4 }); io.observe(el); }
    else el.textContent = end.toLocaleString('ru-RU');
  });
})();