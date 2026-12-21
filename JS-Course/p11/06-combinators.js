        const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const fail = (ms, message) => new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));
const t0 = performance.now();
const elapsed = () => `≈${Math.round((performance.now() - t0) / 100) * 100} мс`;
Promise.all([getProduct(1), getProduct(2), getProduct(3)])
    .then((products) => {
        console.log('all:', products.map((p) => p.name), elapsed());
    });
    Promise.all([getProduct(1), getProduct(99), getProduct(3)])
    .then((list) => console.log('не выполнится', list))
    .catch((e) => console.log('all отклонён:', e.message));
Promise.allSettled([getProduct(1), getProduct(99), getProduct(3)])
    .then((results) => {
        for (const r of results) {
            if (r.status === 'fulfilled') console.log('  ok:', r.value.name);
            else console.log('  ошибка:', r.reason.message);
        }
    });
const slowRequest = delay(800, 'медленный ответ');
Promise.race([slowRequest, fail(300, 'таймаут 300 мс')])
    .then((v) => console.log('race:', v))
    .catch((e) => console.log('race:', e.message, elapsed()));
    Promise.any([fail(100, 'зеркало A упало'), delay(400, 'зеркало B'), delay(250, 'зеркало C')])
    .then((v) => console.log('any: ответ от', v));
 
Promise.any([fail(100, 'A'), fail(200, 'B')])
    .catch((e) => console.log('any:', e.name, e.errors.map((x) => x.message)));
