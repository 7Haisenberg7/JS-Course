function promisify(fn) {
    return function (...args) {
        return new Promise((resolve, reject) => {
            fn(...args, (error, result) => {
                if (error) reject(error);
                else resolve(result);
            });
        });
    };
}
const getSimilar = promisify(getSimilarCb);
function loadProductWithPromises(id) {
    let loadedProduct;
    return getProduct(id)
        .then((product) => {
            loadedProduct = product;
            return getReviews(product.id);
        })
        .then((reviews) => {
            return getSimilar(loadedProduct.id).then((similar) => ({
                product: loadedProduct,
                reviews,
                similar,
            }));
        })
        .then((data) => {
            console.log('Успех (Promises):', data);
        })
        .catch((error) => {
            console.error('Единый catch поймал ошибку:', error.message);
        });
}
loadProductWithPromises(1);
loadProductWithPromises(2);
