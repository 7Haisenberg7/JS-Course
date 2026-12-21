document.addEventListener('click', () => console.log('1. document (погружение)'), true);
list.addEventListener('click', () => console.log('2. list (погружение)'), true);
list.addEventListener('click', () => console.log('5. list (всплытие)'), false);
document.addEventListener('click', () => console.log('6. document (всплытие)'), false);

function bindCardBubble() {
  const firstCard = list.querySelector('.product');
  if (!firstCard) return;

  firstCard.addEventListener('click', () => console.log('3. card (погружение)'), true);
  firstCard.addEventListener('click', (e) => {
    console.log('4. card (всплытие)');
    if (document.getElementById('stop-bubble').checked) {
      e.stopPropagation();
      console.log('Всплытие остановлено на карточке');
    }
  }, false);
}

bindCardBubble();
document.addEventListener('catalog:rendered', bindCardBubble);
