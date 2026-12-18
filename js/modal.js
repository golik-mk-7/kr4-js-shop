// ==========================================================================
// modal.js — открытие и закрытие модального окна <dialog>
// ==========================================================================
// Использует showModal() — фокус автоматически уходит внутрь диалога,
// Esc закрывает окно. Кнопка закрытия и отмена работают через addEventListener.
// ==========================================================================

function initModal() {
  const dialog = document.getElementById('order-dialog');
  const closeBtn = document.getElementById('close-order-dialog');
  const cancelBtn = document.getElementById('cancel-order');
  const productInput = document.getElementById('quick-product');

  if (!dialog) return; // защита: на страницах без модалки

  // Открытие по кнопкам с data-open-dialog (на product.html)
  document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (productInput && btn.dataset.product) {
        productInput.value = btn.dataset.product;
      }
      dialog.showModal();
    });
  });

  // Закрытие
  if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
  if (cancelBtn) cancelBtn.addEventListener('click', () => dialog.close());

  // Закрытие по клику на backdrop
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initModal);
} else {
  initModal();
}