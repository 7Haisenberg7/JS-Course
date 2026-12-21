    async function answer() {
    return 42;
}
    console.log('async-функция вернула:', answer());
    answer().then((v) => console.log('значение:', v));
    async function showProductPage(id) {
    try {
        const product = await getProduct(id);
        const reviews = await getReviews(product.id);
        const next = await getProduct(product.id + 1);
        console.log(`${product.name}: ${reviews.length} отзыва, дальше ${next.name}`);
    } catch (error) {
        console.log('Не удалось:', error.message);
    }
}
    showProductPage(1);
    showProductPage(3);
    console.log('функции вызваны, ждём ответов');
    const round = (ms) => `≈${Math.round(ms / 100) * 100} мс`;
 
    async function sequential() {
    const t = performance.now();
    const a = await getProduct(1);
    const b = await getProduct(2);
    const c = await getProduct(3);
    console.log('последовательно:', round(performance.now() - t));
}
 
    async function parallel() {
    const t = performance.now();
    const [a, b, c] = await Promise.all([getProduct(1), getProduct(2), getProduct(3)]);
    console.log('параллельно:', round(performance.now() - t));
}
 
    setTimeout(async () => {
    await sequential();
    await parallel();
}, 500);
    let calls = 0;
    function unstableRequest() {
    calls++;
    return calls < 3 ? Promise.reject(new Error(`сбой ${calls}`)) : Promise.resolve('данные');
}
 
        async function retry(fn, times) {
        for (let attempt = 1; attempt <= times; attempt++) {
        try {
            return await fn();
        } catch (error) {
            console.log(`  попытка ${attempt}: ${error.message}`);
            if (attempt === times) throw error;
        }
    }
}
 
    setTimeout(() => {
    retry(unstableRequest, 5).then((v) => console.log('retry: получили', v));
    }, 1100);
