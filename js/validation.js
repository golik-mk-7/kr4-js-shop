// ==========================================================================
// validation.js — базовая валидация формы (без alert!)
// ==========================================================================
// • ошибки выводятся на страницу через textContent в span.field-error
// • aria-invalid="true" на проблемных полях
// • успешное сообщение — в DOM, не alert()
// • после успешной отправки корзина очищается (имитация оформления заказа)
// ==========================================================================

// Правила проверки одного поля.
function validateField(field) {
  const value = field.value.trim();
  const type = field.type;
  const name = field.name;

  // Чекбокс согласия
  if (type === 'checkbox') {
    return field.checked ? '' : 'Необходимо согласие на обработку данных';
  }

  // Обязательные поля
  if (field.required && value === '') {
    return 'Это поле обязательно для заполнения';
  }

  // E-mail
  if (type === 'email' && value !== '') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      return 'Введите корректный e-mail, например student@example.ru';
    }
  }

  // Телефон
  if (type === 'tel' && value !== '') {
    const digits = value.replace(/\D/g, '');
    if (digits.length < 10) {
      return 'Введите корректный номер телефона (минимум 10 цифр)';
    }
  }

  // Дата — не в прошлом
  if (type === 'date' && value !== '') {
    const selected = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      return 'Дата связи не может быть в прошлом';
    }
  }

  return '';
}

// Показать/скрыть ошибку у поля.
function showFieldError(field, message) {
  const errorEl = document.getElementById(`${field.id}-error`) ||
                  field.closest('.field')?.querySelector('.field-error');

  if (message) {
    field.setAttribute('aria-invalid', 'true');
    if (errorEl) errorEl.textContent = message;
  } else {
    field.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
  }
}

// Валидация всей формы.
function validateForm(form) {
  let isValid = true;
  let firstInvalid = null;

  Array.from(form.elements).forEach((field) => {
    if (!field.willValidate) return;

    const message = validateField(field);
    showFieldError(field, message);

    if (message && isValid) {
      isValid = false;
      firstInvalid = field;
    }
  });

  return { isValid, firstInvalid };
}

// Подключение валидации к форме.
function setupFormValidation(formId, successId) {
  const form = document.getElementById(formId);
  const successMessage = document.getElementById(successId);
  if (!form) return; // защита: на других страницах формы нет

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // backend нет — отправку отменяем

    const { isValid, firstInvalid } = validateForm(form);

    if (!isValid) {
      if (successMessage) successMessage.hidden = true;
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Успех — сообщение на страницу, очистка формы (имитация отправки)
    if (successMessage) {
      successMessage.hidden = false;
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();

    // Очистка корзины после успешной заявки (имитация оформления заказа)
    if (typeof clearCart === 'function') {
      clearCart();
    }

    // Если форма внутри модалки — закрываем
    const dialog = form.closest('dialog');
    if (dialog) {
      setTimeout(() => dialog.close(), 800);
    }
  });

  // Мгновенная проверка поля при уходе фокуса (blur)
  Array.from(form.elements).forEach((field) => {
    if (!field.willValidate) return;
    field.addEventListener('blur', () => {
      const message = validateField(field);
      showFieldError(field, message);
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setupFormValidation('order-form', 'success-message');
    setupFormValidation('contact-form', 'contact-success-message');
    setupFormValidation('quick-order-form', 'quick-success');
  });
} else {
  setupFormValidation('order-form', 'success-message');
  setupFormValidation('contact-form', 'contact-success-message');
  setupFormValidation('quick-order-form', 'quick-success');
}