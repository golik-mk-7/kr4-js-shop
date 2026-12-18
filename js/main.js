// ==========================================================================
// main.js — общая инициализация: бургер-меню, тёмная тема, страница товара
// ==========================================================================
// Все операции с элементами защищены проверкой if (element), чтобы скрипт
// не падал на страницах, где нужного элемента нет (требование методички).
// ==========================================================================

// --------------------------------------------------------------------------
// БУРГЕР-МЕНЮ
// --------------------------------------------------------------------------
function initBurgerMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.site-nav__list');
  if (!toggle || !list) return;

  toggle.addEventListener('click', () => {
    const isOpen = list.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  // Закрытие меню при клике на ссылку (мобильный UX)
  list.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      list.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// --------------------------------------------------------------------------
// ТЁМНАЯ ТЕМА (самостоятельная доработка) — classList + localStorage
// --------------------------------------------------------------------------
const THEME_KEY = 'marydivita-theme';

function applyTheme(theme) {
  const toggle = document.querySelector('#theme-toggle');
  if (theme === 'dark') {
    document.body.classList.add('dark-theme');
    if (toggle) {
      toggle.textContent = '☀️';
      toggle.setAttribute('aria-pressed', 'true');
    }
  } else {
    document.body.classList.remove('dark-theme');
    if (toggle) {
      toggle.textContent = '🌙';
      toggle.setAttribute('aria-pressed', 'false');
    }
  }
}

function initTheme() {
  const toggle = document.querySelector('#theme-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem(THEME_KEY);
  applyTheme(saved === 'dark' ? 'dark' : 'light');

  toggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-theme');
    const next = isDark ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });
}

// --------------------------------------------------------------------------
// СТРАНИЦА ТОВАРА (product.html) — вывод из data.js по query string ?id=
// --------------------------------------------------------------------------
function initProductPage() {
  const container = document.querySelector('#product-detail');
  if (!container) return; // защита: на других страницах контейнера нет

  // Читаем id из адреса: product.html?id=3
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const product = products.find((p) => p.id === id);

  if (!product) {
    container.textContent = '';
    const msg = document.createElement('p');
    msg.textContent = 'Котёнок не найден. Вернитесь в каталог.';
    const link = document.createElement('a');
    link.href = 'catalog.html';
    link.classList.add('button');
    link.textContent = 'В каталог';
    container.append(msg, link);
    return;
  }

  document.title = `${product.title} — Питомник Marydivita`;
  const breadcrumb = document.querySelector('#breadcrumb-name');
  if (breadcrumb) breadcrumb.textContent = product.title;

  // Галерея
  const gallery = document.createElement('div');
  gallery.classList.add('product-detail__gallery');

  const img = document.createElement('img');
  img.classList.add('product-detail__image');
  img.src = product.image;
  img.alt = `Котёнок ${product.title} — ${categoryLabels[product.category]}`;
  img.width = 960;
  img.height = 720;
  gallery.append(img);

  // Информация
  const info = document.createElement('div');
  info.classList.add('product-detail__info');

  const title = document.createElement('h1');
  title.textContent = product.title;

  const badge = document.createElement('span');
  badge.classList.add('badge');
  if (product.isAvailable) {
    badge.classList.add('badge--in');
    badge.textContent = 'В наличии';
  } else {
    badge.classList.add('badge--out');
    badge.textContent = 'Нет в наличии';
  }

  const price = document.createElement('p');
  price.classList.add('product-detail__price');
  price.textContent = formatPrice(product.price);

  const desc = document.createElement('p');
  desc.textContent = product.description;

  const actions = document.createElement('div');
  actions.classList.add('product-detail__actions');

  const cartBtn = document.createElement('button');
  cartBtn.type = 'button';
  cartBtn.classList.add('button', 'add-to-cart-btn');
  cartBtn.dataset.id = product.id;
  cartBtn.textContent = 'В корзину';
  if (!product.isAvailable) {
    cartBtn.disabled = true;
    cartBtn.textContent = 'Недоступен';
  }

  const orderBtn = document.createElement('button');
  orderBtn.type = 'button';
  orderBtn.classList.add('button', 'button--secondary');
  orderBtn.dataset.openDialog = '';
  orderBtn.dataset.product = product.title;
  orderBtn.textContent = 'Быстрая заявка';

  actions.append(cartBtn, orderBtn);
  info.append(title, badge, price, desc, actions);
  container.append(gallery, info);

  // Таблица характеристик (рендер через createElement + textContent)
  const specsSection = document.querySelector('#specs-section');
  const specsBody = document.querySelector('#specs-body');
  if (specsSection && specsBody) {
    specsSection.hidden = false;
    const caption = document.querySelector('#specs-caption');
    if (caption) caption.textContent = `Характеристики котёнка ${product.title}`;

    const rows = [
      ['Порода', categoryLabels[product.category] || product.category],
      ['Возраст', product.age],
      ['Пол', product.gender],
      ['Окрас', product.color],
      ['Наличие', product.isAvailable ? 'Свободен' : 'Зарезервирован'],
      ['Документы', 'Ветпаспорт, метрика']
    ];

    rows.forEach(([label, value]) => {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = label;
      const td = document.createElement('td');
      td.textContent = value;
      tr.append(th, td);
      specsBody.append(tr);
    });
  }
}

// --------------------------------------------------------------------------
// ОБЩАЯ ИНИЦИАЛИЗАЦИЯ
// --------------------------------------------------------------------------
function initMain() {
  initBurgerMenu();
  initTheme();
  initProductPage();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMain);
} else {
  initMain();
}