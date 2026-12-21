    async function loadPrice() {
    const response = await fetch('products.xml');
    const text = await response.text();
    console.log('получено символов:', text.length);
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    const catalog = doc.documentElement;
    console.log('корень:', catalog.tagName, '| поставщик:', catalog.getAttribute('supplier'));
    const products = [...doc.querySelectorAll('product')].map((el) => ({
        id: Number(el.getAttribute('id')),
        name: el.querySelector('name').textContent,
        price: Number(el.querySelector('price').textContent),
        stock: Number(el.querySelector('stock').textContent),
    }));
    console.log(products);
    console.log(JSON.stringify(products));
}
    loadPrice();
    
    const bad = new DOMParser().parseFromString('<catalog><product></catalog>', 'application/xml');
    const error = bad.querySelector('parsererror');
    console.log('ошибка разбора?', error !== null);
    console.log(error.textContent.split('\n')[0]);
    
    const cart=  [{id: 7, qty:2}, {id:12,qty:1}];
    const order = document.implementation.createDocument(null,'order');
    for(const line of cart) {
        const item = order.createElement('item');
        item.setAttribute('id', line.id);
        item.setAttribute('qty', line.qty);
        order.documentElement.append(item);
    }
    console.log(new XMLSerializer().serializeToString(order));

    
