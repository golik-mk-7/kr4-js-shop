// ==========================================================================
// catalog.js — генерация карточек, поиск, фильтрация, сортировка
// ==========================================================================
// Использует: querySelector, createElement, textContent, classList, append,
// addEventListener. Данные выводятся ТОЛЬКО через textContent (безопасно).
// ==========================================================================

// Форматирование цены: 100000 -> "100 000 ₽"
function formatPrice(value) {
  return value.toLocaleString('ru-RU') + ' ₽';
}

// Создание одной карточки товара через createElement (безопасный вывод).
function createProductCard(product) {
  const card = document.createElement('article');
  card.classList.add('product-card');
  card.dataset.id = product.id;

  const img = document.createElement('img');
  img.classList.add('product-card__image');
  img.src = product.image;
  img.alt = `Котёнок ${product.title} — ${categoryLabels[product.category] || product.category}`;
  img.width = 640;
  img.height = 480;
  img.loading = 'lazy';

  const badge = document.createElement('span');
  badge.classList.add('badge');
  if (product.isAvailable) {
    badge.classList.add('badge--in');
    badge.textContent = 'В наличии';
  } else {
    badge.classList.add('badge--out');
    badge.textContent = 'Нет в наличии';
  }

  const title = document.createElement('h3');
  title.textContent = product.title;

  const category = document.createElement('p');
  category.textContent = categoryLabels[product.category] || product.category;

  const price = document.createElement('p');
  price.classList.add('product-card__price');
  price.textContent = formatPrice(product.price);

  const actions = document.createElement('div');
  actions.classList.add('product-card__actions');

  const detailLink = document.createElement('a');
  detailLink.classList.add('button', 'button--secondary');
  detailLink.href = `product.html?id=${product.id}`;
  detailLink.textContent = 'Подробнее';

  const addToCartBtn = document.createElement('button');
  addToCartBtn.type = 'button';
  addToCartBtn.classList.add('button', 'add-to-cart-btn');
  addToCartBtn.dataset.id = product.id;
  addToCartBtn.textContent = 'В корзину';
  if (!product.isAvailable) {
    addToCartBtn.disabled = true;
    addToCartBtn.textContent = 'Недоступен';
  }

  actions.append(detailLink, addToCartBtn);
  card.append(img, badge, title, category, price, actions);

  return card;
}

// Рендер списка карточек в контейнер.
function renderProducts(container, list) {
  if (!container) return;
  container.textContent = ''; // очистка перед новым выводом
  const fragment = document.createDocumentFragment();
  list.forEach((product) => {
    fragment.append(createProductCard(product));
  });
  container.append(fragment);
}

// Применение поиска + фильтра + сортировки к копии массива.
function getFilteredProducts() {
  const searchInput = document.querySelector('#search-input');
  const categorySelect = document.querySelector('#category-filter');
  const sortSelect = document.querySelector('#sort-select');

  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const category = categorySelect ? categorySelect.value : 'all';
  const sort = sortSelect ? sortSelect.value : 'default';

  // 1. Фильтрация (поиск по названию + категория)
  let result = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(query);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  // 2. Сортировка применяется к КОПИИ массива, чтобы не ломать исходный порядок
  if (sort === 'price-asc') {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    result = [...result].sort((a, b) => b.price - a.price);
  } else if (sort === 'title-asc') {
    result = [...result].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  return result;
}

// Обновление счётчика найденных товаров.
function updateCount(count) {
  const counter = document.querySelector('#products-count');
  if (counter) {
    counter.textContent = `Найдено котиков: ${count}`;
  }
}

// Пустое состояние.
function toggleEmptyState(count) {
  const emptyState = document.querySelector('#empty-state');
  const container = document.querySelector('#products-container');
  if (emptyState) {
    emptyState.hidden = count !== 0;
  }
  if (container) {
    container.hidden = count === 0;
  }
}

// Полный цикл перерисовки каталога.
function refreshCatalog() {
  const container = document.querySelector('#products-container');
  if (!container) return; // защита: на других страницах контейнера нет
  const filtered = getFilteredProducts();
  renderProducts(container, filtered);
  updateCount(filtered.length);
  toggleEmptyState(filtered.length);
}

// Инициализация каталога (только если на странице есть контейнер).
function initCatalog() {
  const container = document.querySelector('#products-container');
  const searchInput = document.querySelector('#search-input');
  const categorySelect = document.querySelector('#category-filter');
  const sortSelect = document.querySelector('#sort-select');
  const resetBtn = document.querySelector('#reset-filters');

  // Каталог на catalog.html
  if (container) {
    refreshCatalog();

    if (searchInput) searchInput.addEventListener('input', refreshCatalog);
    if (categorySelect) categorySelect.addEventListener('change', refreshCatalog);
    if (sortSelect) sortSelect.addEventListener('change', refreshCatalog);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (categorySelect) categorySelect.value = 'all';
        if (sortSelect) sortSelect.value = 'default';
        refreshCatalog();
      });
    }
  }

  // Популярные котики на index.html
  const popularContainer = document.querySelector('#popular-products');
  if (popularContainer) {
    const popular = [...products].sort((a, b) => b.price - a.price).slice(0, 3);
    renderProducts(popularContainer, popular);
  }
}

// Запуск после загрузки DOM.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCatalog);
} else {
  initCatalog();
}