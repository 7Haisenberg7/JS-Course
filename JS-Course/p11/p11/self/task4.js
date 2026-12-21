async function loadProductAsync(id) {
    const start = Date.now();
    try {
        const product = await getProduct(id);
        const [reviews, similar] = await Promise.all([
            getReviews(product.id),
            getSimilar(product.id),
        ]);
        console.log(`Успех за ${Date.now() - start} мс:`, {
            product: product.name,
            reviews,
            similar: similar.map((s) => s.name),
        });
    } catch (error) {
        console.error('Ошибка в async/await:', error.message);
    }
}
loadProductAsync(1);
