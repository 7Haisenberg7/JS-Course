    console.log('До создания промиса');
    const promise = new Promise((resolve, reject) => {
        console.log('Исполнитель запущен');
        setTimeout(() => resolve('готово'), 100);
    });
    console.log('После создания:', promise);
    promise.then((value) => console.log('Результат:', value));
    const once = new Promise((resolve, reject) => {
        resolve('первый');
        resolve('Второй');
        reject(new Error ('Ошибка'));
    });
    once.then((v) => console.log('once:', v));
    const p1 = getProduct(2);
    console.log('getProduct(2) вернул:', p1);
    p1.then((product) => console.log('товар 2:', product.name));
    function promisify(fn){
        return(...args) => new Promise((resolve, reject) => {
         fn(...args, (error, result) => (error ? reject(error) : resolve(result)));
        });
    }
    const getReviewsP = promisify(getReviewsCb);
    getReviewsP(1).then((list) => console.log('Отзывы через promifisy:', list));
