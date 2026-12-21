const tooltip = document.getElementById('tooltip');
let hoverTimer = null;

list.addEventListener('mouseover', (e) => {
  const card = e.target.closest('.product');
  if (!card || card.contains(e.relatedTarget)) return;

  const item = catalog.find(x => x.id === Number(card.dataset.id));
  clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => {
    tooltip.textContent = item.specs;
    const r = card.getBoundingClientRect();
    tooltip.style.left = r.left + 'px';
    tooltip.style.top = (r.bottom + 5) + 'px';
    tooltip.classList.remove('hidden');
  }, 300);
});

list.addEventListener('mouseout', (e) => {
  const card = e.target.closest('.product');
  if (!card || card.contains(e.relatedTarget)) return;

  clearTimeout(hoverTimer);
  tooltip.classList.add('hidden');
});


const area = document.getElementById('area');
let dragId = null;

list.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return;
  const card = e.target.closest('.product');
  if (card) dragId = Number(card.dataset.id);
});

document.addEventListener('pointermove', (e) => {
  if (dragId === null) return;
  const r = area.getBoundingClientRect();
  const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  area.classList.toggle('active', inside);
});

document.addEventListener('pointerup', (e) => {
  if (dragId === null) return;
  const r = area.getBoundingClientRect();
  const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;

  if (inside) {
    const item = catalog.find(x => x.id === dragId);
    item.qty += 1;
    render();
    if (typeof dispatchCartChanged === 'function') dispatchCartChanged();
  }
  dragId = null;
  area.classList.remove('active');
});
