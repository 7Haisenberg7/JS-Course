    console.log('1. Начало');
    setTimeout(() => console.log('3 таймер 0мс'),);
    console.log('2. Конец');
    const start = performance.now();
    setTimeout(() => {
        const waited = performance.now() - start;
        console.log('Таймер на 10мс сработал через', waited >=300 ? 'не менее 300мс':
            'Менее 300мс');
    }, 10);
    while (performance.now()-start < 300) { 
        console.log('Долгий цикл закончился')
    }

    getProductCb(1, (err1, product) => {
    if (err1) return console.log(err1.message);
    getReviewsCb(product.id, (err2, reviews) => {
        if (err2) return console.log(err2.message);
        getProductCb(product.id + 1, (err3, next) => {
            if (err3) return console.log(err3.message);
            console.log(`${product.name}: отзывы ${reviews.join(', ')}; дальше ${next.name}`);
        });
    });
});
