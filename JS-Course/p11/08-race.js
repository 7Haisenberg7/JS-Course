    const app = document.getElementById('app');
    async function onSearchNaive(query) {
    const names = await searchProducts(query);
    app.textContent =`«${query}»: ${names.join(', ')}`;
    console.log('показан ответ для', query);
}
    onSearchNaive('м');
    onSearchNaive('мо');
    setTimeout(() => console.log('на странице:', app.textContent), 500);
    let lastRequestld = 0;
    async function onSearch(query) {
        const requestld = ++lastRequestld;
        const names = await searchProducts(query);
        if (requestld !==lastRequestld) {
            console.log('устаревший ответ для:', query, 'отброшен');
            return;
        }
        app.textContent=  `«${query}»: ${names.join(', ')}`;
        console.log('показан ответ для ', query)
    }
    setTimeout(() => {
        onSearch('м');
        onSearch('мо');
        setTimeout (() => console.log('теперь на странице', app.textContent), 500)
    }, 600);