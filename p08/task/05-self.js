function dispatchCartChanged() {
  const total = catalog.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = catalog.reduce((sum, item) => sum + item.qty, 0);

  document.dispatchEvent(new CustomEvent('cart:changed', {
    detail: { total, count }
  }));
}


document.addEventListener('cart:changed', (e) => {
  document.getElementById('count').textContent = e.detail.count;
  document.getElementById('total').textContent = e.detail.total;
});

document.addEventListener('cart:changed', (e) => {
  document.getElementById('side-count').textContent = e.detail.count;
  document.getElementById('side-total').textContent = e.detail.total;
});


document.addEventListener('cart:changed', (e) => {
  const { total, count } = e.detail;
  document.title = count > 0 ? `(${count}) ${total} ₽ — Kreativa Shop` : 'Практическая работа 8';
});
