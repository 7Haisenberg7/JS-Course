function loadProductWithCallbacks(id) {
    getProductCb(id, (errProd, product) => {
        if (errProd) {
            return console.error('Ошибка на уровне товара:', errProd.message);
        }
        console.log('1. Товар:', product.name, product.price);

        getReviewsCb(product.id, (errRev, reviews) => {
            if (errRev) {
                return console.error('Ошибка на уровне отзывов:', errRev.message);
            }
            console.log('2. Отзывы:', reviews);

            getSimilarCb(product.id, (errSim, similar) => {
                if (errSim) {
                    return console.error('Ошибка на уровне похожих:', errSim.message);
                }
                console.log('3. Похожие:', similar.map((s) => s.name));
            });
        });
    });
}
loadProductWithCallbacks(1);
setTimeout(() => loadProductWithCallbacks(2), 400);
