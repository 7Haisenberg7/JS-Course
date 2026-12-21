async function loadSixProducts() {
    const ids =;
    const results = await Promise.allSettled(ids.map((id) => getProduct(id)));

    const succeeded = results
        .filter((r) => r.status === 'fulfilled')
        .map((r) => r.value.name);
    const failedCount = results.filter((r) => r.status === 'rejected').length;

    console.log('Удачно загружены:', succeeded);
    console.log('Число ошибок:', failedCount);
}
function withTimeout(promise, ms = 200) {
    const timeout = new Promise((_, reject) => {
        setTimeout(() => reject(new Error(`Таймаут ${ms} мс истёк`)), ms);
    });
    return Promise.race([promise, timeout]);
}
async function retry(fn, times = 3, delay = 150) {
    for (let attempt = 1; attempt <= times; attempt++) {
        try {
            return await fn();
        } catch (error) {
            console.warn(`Попытка ${attempt} из ${times} не удалась: ${error.message}`);
            if (attempt === times) throw error;
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
    }
}
loadSixProducts();
withTimeout(getProduct(1), 200).then((p) => console.log('Успели в таймаут:', p.name));
retry(() => getSimilar(2), 3, 150).catch((e) => console.log('Итог retry:', e.message));
