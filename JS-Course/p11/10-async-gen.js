    async function* loadPages() {
    let page = 1;
    while (true) {
        const data = await getPage(page);
        console.log(`  загружена страница ${page}`);
        yield data.items;
        if (!data.hasMore) return;
        page++;
    }
}
    (async () => {
    for await (const items of loadPages()) {
        console.log('показываем:', items.join(', '));
        if (items.includes('Монитор')) {
            console.log('нашли монитор, дальше не грузим');
            break;
        }
    }
})();
