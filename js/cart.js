// ==========================================================================
// cart.js — корзина (самостоятельная доработка)
// ==========================================================================
// • добавление/удаление товаров
// • расчёт суммы через reduce
// • сохранение в localStorage
// • счётчик в шапке на всех страницах
// ==========================================================================

const CART_KEY = 'marydivita-cart';

// Чтение корзины из localStorage (с защитой от битых данных).
function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

// Сохранение корзины в localStorage.
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Обновление счётчика в шапке.
function updateCartCounter() {
  const counter = document.querySelector('#cart-counter');
  if (!counter) return;
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  counter.textContent = totalQty;
}

// Добавление товара в корзину.
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product || !product.isAvailable) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 });
  }

  saveCart(cart);
  updateCartCounter();
  renderCartPage();
}

// Удаление товара из корзины.
function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  updateCartCounter();
  renderCartPage();
}

// Полная очистка корзины.
function clearCart() {
  saveCart([]);
  updateCartCounter();
  renderCartPage();
}

// Расчёт суммы через reduce (самостоятельная доработка).
function getCartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Рендер страницы cart.html.
function renderCartPage() {
  const list = document.querySelector('#cart-list');
  const emptyBlock = document.querySelector('#cart-empty');
  const contentBlock = document.querySelector('#cart-content');
  if (!list) return; // защита: на других страницах списка нет

  const cart = getCart();

  if (cart.length === 0) {
    if (emptyBlock) emptyBlock.hidden = false;
    if (contentBlock) contentBlock.hidden = true;
    return;
  }

  if (emptyBlock) emptyBlock.hidden = true;
  if (contentBlock) contentBlock.hidden = false;

  list.textContent = '';

  cart.forEach((item) => {
    const li = document.createElement('li');
    li.classList.add('cart-item');

    const img = document.createElement('img');
    img.classList.add('cart-item__image');
    img.src = item.image;
    img.alt = `Котёнок ${item.title}`;
    img.width = 80;
    img.height = 80;

    const info = document.createElement('div');
    info.classList.add('cart-item__info');

    const title = document.createElement('h3');
    title.textContent = item.title;

    const qty = document.createElement('p');
    qty.textContent = `Количество: ${item.qty}`;

    const price = document.createElement('p');
    price.classList.add('cart-item__price');
    price.textContent = formatPrice(item.price * item.qty);

    info.append(title, qty, price);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.classList.add('cart-item__remove');
    removeBtn.dataset.id = item.id;
    removeBtn.textContent = 'Удалить';

    li.append(img, info, removeBtn);
    list.append(li);
  });

  // Сумма через reduce
  const total = getCartTotal(cart);
  const totalEl = document.querySelector('#cart-total');
  const itemsCountEl = document.querySelector('#cart-items-count');
  if (totalEl) totalEl.textContent = formatPrice(total);
  if (itemsCountEl) {
    itemsCountEl.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  }
}

// Делегирование кликов по кнопкам «В корзину» (на всех страницах с карточками).
function initCartEvents() {
  document.addEventListener('click', (event) => {
    const addBtn = event.target.closest('.add-to-cart-btn');
    if (addBtn && addBtn.dataset.id) {
      addToCart(Number(addBtn.dataset.id));
      addBtn.textContent = '✓ Добавлено';
      setTimeout(() => { addBtn.textContent = 'В корзину'; }, 1200);
      return;
    }

    const removeBtn = event.target.closest('.cart-item__remove');
    if (removeBtn && removeBtn.dataset.id) {
      removeFromCart(Number(removeBtn.dataset.id));
      return;
    }

    const clearBtn = event.target.closest('#clear-cart');
    if (clearBtn) {
      clearCart();
    }
  });
}

// Инициализация корзины.
function initCart() {
  updateCartCounter();
  renderCartPage();
  initCartEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCart);
} else {
  initCart();
}