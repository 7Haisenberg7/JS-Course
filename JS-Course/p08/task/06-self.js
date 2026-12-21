const modal = document.getElementById('modal');
let modalController = null;
let keydownCalls = 0;

document.getElementById('open').addEventListener('click', () => {
  modal.classList.remove('hidden');
  modalController = new AbortController();

  document.addEventListener('keydown', (e) => {
    keydownCalls += 1;
    console.log('Вызов keydown в модальном окне, счётчик =', keydownCalls);
    if (e.key === 'Escape') closeModal();
  }, { signal: modalController.signal });
});

function closeModal() {
  modal.classList.add('hidden');
  if (modalController) modalController.abort();
}

document.getElementById('close').addEventListener('click', closeModal);
