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
   const list = document.createElement('ul');
const sentinel = document.createElement('p');
sentinel.textContent = 'Загрузка…';
document.getElementById('app').append(list, sentinel);
 
const pages = loadPages();
 
const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    const { value, done } = await pages.next();
    if (done) {
        sentinel.textContent = 'Больше товаров нет';
        observer.disconnect();
        return;
    }
    for (const name of value) {
        const li = document.createElement('li');
        li.textContent = name;
        list.append(li);
    }
    // часовой мог остаться на экране: подписываемся заново,
    // чтобы наблюдатель проверил его положение ещё раз
    observer.unobserve(sentinel);
    observer.observe(sentinel);
});
observer.observe(sentinel);
