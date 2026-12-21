    let current;
    getProduct(1)
    .then((product)=> {
        current = product;
        return getReviews(product.id);
    })
    .then((reviews)=> {
        console.log(current.name, 'отзывы:', reviews);
        return getProduct(current.id+ 1);
    })
    .then((next)=> console.log('Следующий товар:', next.name))
    .catch((error)=> console.log('Ошибка на любом шаге:', error.message));
    getProduct(2)
    .then((product) => {
        getReviews(product.id);
    })
    .then((reviews)=> console.log('Без return получили:', reviews));
    getProduct(3)
    .then((p) => getProduct(p.id + 1))
    .then((p) => console.log('этот шаг пропущен', p))
    .then(() => console.log('и этот тоже'))
    .catch((e) => console.log('цепочка остановлена', e.message));