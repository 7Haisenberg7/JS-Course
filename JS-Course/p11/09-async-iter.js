    const catalog = {
        [Symbol.asyncIterator](){
            let page = 1;
            let finished= false;
            return {
                async next() {
                    if (finished) return {done: true, value : undefined};
                    const data= await getPage(page++);
                    finished = !data.hasMore;
                    return {done: false , value: data};
                },
            };
        },
    };
    (async() => {
        for await (const data of catalog) {
            console.log(`страница ${data.page}:`, data.items);
        }
        console.log('Каталог загружен полностью');
    })();