const root = document.getElementById('catalog-root');
let state = {
    status: 'loading', 
    data: [],
    error: null,
};
let activeRequestId = 0;
let shouldFailFirstTime = true; 
function fetchProductsCatalog() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFailFirstTime) {
                reject(new Error('Не удалось загрузить каталог'));
            } else {
                resolve(DB.products);
            }
        }, 300);
    });
}
function render(st) {
    if (st.status === 'loading') {
        root.innerHTML = '<p>Загрузка…</p>';
        return;
    }
    if (st.status === 'error') {
        root.innerHTML = `
            <p style="color: red;">${st.error}</p>
            <button id="retry-btn">Повторить</button> `;
        document.getElementById('retry-btn').addEventListener('click', () => {
            shouldFailFirstTime = false; 
            loadCatalog();
        });
        return;
    }
    if (st.status === 'success') {
        root.innerHTML = `<ul>${st.data
            .map((p) => `<li>${p.name} — ${p.price} руб.</li>`)
            .join('')}</ul>`;
    }
}
async function loadCatalog() {
    if (state.status === 'loading' && activeRequestId > 0) return;

    const requestId = ++activeRequestId;
    state = { status: 'loading', data: [], error: null };
    render(state);
    try {
        const products = await fetchProductsCatalog();
        if (requestId !== activeRequestId) return; // Игнорируем устаревший ответ
        state = { status: 'success', data: products, error: null };
    } catch (err) {
        if (requestId !== activeRequestId) return;
        state = { status: 'error', data: [], error: err.message };
    }
    render(state);
}
loadCatalog();
