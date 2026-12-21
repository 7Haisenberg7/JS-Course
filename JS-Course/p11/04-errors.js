getProduct(2)
    .then((p) => {
    if (p.price < 1000) throw new Error(`${p.name}: цена ниже минимальной`);
    return p;
    })
    .catch((error) => console.log('catch:', error.message))
    .finally(() => console.log('finally: запрос завершён'));
    getProduct(42).then((p) => console.log(p));
    getProduct(77)
    .catch(() => ({id: 0, name: 'Товар-заглушка', price: 0}))
    .then((p)=> console.log('показываем:', p.name));
