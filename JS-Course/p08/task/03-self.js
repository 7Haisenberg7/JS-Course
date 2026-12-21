const qtyInput = document.getElementById('qty-input');

search.addEventListener('input', () => {
  selectedIndex = 0;
  render();
});
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement !== search) {
    e.preventDefault();
    search.focus();
  }
  if (e.key === 'Escape' && document.activeElement === search) {
    search.value = '';
    render();
  }
  if (document.activeElement.tagName !== 'INPUT') {
    const len = list.querySelectorAll('.product').length;
    if (!len) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % len;
      render();
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + len) % len;
      render();
    }
  }
});
qtyInput.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter') {
    const selected = list.querySelector('.product.selected');
    if (!selected) return;
    const item = catalog.find(x => x.id === Number(selected.dataset.id));
    item.qty += Math.max(1, Number(qtyInput.value) || 1);
    render();
    if (typeof dispatchCartChanged === 'function') dispatchCartChanged();
  }
});
