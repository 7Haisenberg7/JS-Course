    const ready = Promise.resolve(42);
    ready.then((v) => console.log('then получил:', v));
    console.log('этот код раньше then');
    const productPromise = getProduct(1);
    productPromise.then((p)=> console.log('Обработчик 1:', p.name));
    productPromise.then((p) => console.log('Обработчик 2:', p.price));
    setTimeout(() => {
        productPromise.then((p) => console.log('поздний обработчик:', p.name));
    }, 300)
    const pricePromise = getProduct(3).then((p) => p.price);
    console.log('then вернул:', pricePromise);
    pricePromise.then((price) => console.log('цена монитора:', price));