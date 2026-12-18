// Две проверки '+' по товару с data-id="2"
document.querySelector('[data-id="2"] [data-action="plus"]')
  .dispatchEvent(new MouseEvent('click', { bubbles: true }));
document.querySelector('[data-id="2"] [data-action="plus"]')
  .dispatchEvent(new MouseEvent('click', { bubbles: true }));

let result = document.querySelector('[data-id="2"] .qty').textContent;
console.assert(result === '2', 'ожидали 2, получили', result);

// Проверка '−'
document.querySelector('[data-id="2"] [data-action="minus"]')
  .dispatchEvent(new MouseEvent('click', { bubbles: true }));

result = document.querySelector('[data-id="2"] .qty').textContent;
console.assert(result === '1', 'ожидали 1, получили', result);

console.log('тест пройден:', result === '1');

// Сбрасываем тестовое количество обратно в 0
document.querySelector('[data-id="2"] [data-action="remove"]')
  .dispatchEvent(new MouseEvent('click', { bubbles: true }));
