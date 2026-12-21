    const DB = {
        products: [
            {id: 1, name: 'Клавиатура', price : 2500},
            {id: 2, name: 'мышь', price : 900},
            {id: 3, name: 'Монитор', price : 15000},
        ],
        reviews : {1: ['Удобная' , 'Тихая'], 2: ['Легкая'], 3: []},
    };
    function getProductCb(id, callback) {
    setTimeout(() => {
        const product = DB.products.find((p) => p.id === id);
        if (product) callback(null, product);
        else callback(new Error(`Товар ${id} не найден`));
    }, 100);
    }
 
    function getReviewsCb(id, callback) {
    setTimeout(() => callback(null, DB.reviews[id] ?? []), 100);
    }

    function getProduct(id) {
    return new Promise((resolve, reject) => {
        getProductCb(id, (error, product) => {
            if (error) reject(error);
            else resolve(product);
        });
    });
}
 
    function getReviews(id) {
    return new Promise((resolve) => getReviewsCb(id, (e, list) => resolve(list)));
}
function searchProducts(query) {
    const ms = query.length === 1 ? 300 : 100;
    return new Promise((resolve) => setTimeout(() => {
        const q = query.toLowerCase();
        resolve(DB.products.filter((p) => p.name.toLowerCase().includes(q)).map((p) => p.name));
    }, ms));
}

