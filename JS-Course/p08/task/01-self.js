const catalog = [
  { id: 1, name: 'Клавиатура', price: 5000, specs: 'Механическая, подсветка RGB', qty: 0, fav: false },
  { id: 2, name: 'Мышь', price: 2500, specs: 'Беспроводная, 16000 DPI', qty: 0, fav: false },
  { id: 3, name: 'Коврик', price: 1000, specs: 'Размер XL, тканевый', qty: 0, fav: false }
];
let selectedIndex = 0;
const list = document.getElementById('list');
const search = document.getElementById('search');
function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = catalog.filter(item => item.name.toLowerCase().includes(query));
  if (selectedIndex >= filtered.length) selectedIndex = Math.max(0, filtered.length - 1);
  list.innerHTML = filtered.map((item, idx) => `
    <li class="product ${idx === selectedIndex ? 'selected' : ''} ${item.fav ? 'fav' : ''}" data-id="${item.id}">
      ${item.name} (${item.price} ₽)
      <button data-action="minus">−</button>
      <b class="qty">${item.qty}</b>
      <button data-action="plus">+</button>
      <button data-action="remove">X</button>
      <button data-action="fav">${item.fav ? '★' : '☆'}</button>
    </li>
  `).join('');
  document.dispatchEvent(new Event('catalog:rendered'));
}
list.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const li = btn.closest('.product');
  const item = catalog.find(x => x.id === Number(li.dataset.id));
  const action = btn.dataset.action;
  if (action === 'plus') item.qty += 1;
  if (action === 'minus') item.qty = Math.max(0, item.qty - 1);
  if (action === 'remove') item.qty = 0;
  if (action === 'fav') item.fav = !item.fav;
  render();
  if (typeof dispatchCartChanged === 'function') dispatchCartChanged();
});
render();
