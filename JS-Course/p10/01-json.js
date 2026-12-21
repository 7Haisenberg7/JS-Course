    const product = { id: 7, name: 'Клавиатура', price: 125050, tags: ['usb', 'rgb'], inStock: true };
    const text = JSON.stringify(product);
    console.log(text);
    console.log(typeof text, text.length, 'символов');
    const restored = JSON.parse(text);
    console.log(restored);
    console.log('та же ссылка?', restored === product, '| то же имя?', restored.name === product.name);
    console.log(JSON.stringify({ id: 7, tags: ['usb', 'rgb'] }, null, 2));
    const tricky = {
    created: new Date(Date.UTC(2026, 9, 31, 12, 0)),
    items: new Map([[7, 2], [12, 1]]),
    colors: new Set(['red', 'black']),
    note: undefined,
    total() { return 0; },
    rating: NaN,
    list: [1, undefined, () => {}],
    };
    const json = JSON.stringify(tricky);
    console.log(json);
    const back = JSON.parse(json);
    console.log(typeof back.created, back.items, back.colors);
    const broken = ["{name: 'Мышь'}", '{"price": 790,}', '{"price": 790}'];
for (const s of broken) {
    try {
        console.log('разобрано:', JSON.parse(s));
    } catch (err) {
        console.log(err.name, '|', err.message);
    }
}
function replacer(key, value) {
    const original = this[key];             // значение до toJSON
    if (original instanceof Date) return { __type: 'Date', iso: original.toISOString() };
    if (value instanceof Map) return { __type: 'Map', entries: [...value] };
    if (value instanceof Set) return { __type: 'Set', values: [...value] };
    return value;
}
 
    function reviver(key, value) {
        if (value && value.__type === 'Date') return new Date(value.iso);
        if (value && value.__type === 'Map') return new Map(value.entries);
        if (value && value.__type === 'Set') return new Set(value.values);
        return value;
    }
    
    const cartState = { created: new Date(Date.UTC(2026, 9, 31)), items: new Map([[7, 2], [12, 1]]) };
    const saved = JSON.stringify(cartState, replacer);
    console.log(saved);
    const loaded = JSON.parse(saved, reviver);
    console.log(loaded.created instanceof Date, loaded.items);
    console.log('товар 7, штук:', loaded.items.get(7));
    const user = { name: 'Анна', email: 'anna@mail.ru', password: 'qwerty', cart: [7, 12] };
    console.log(JSON.stringify(user, ['name', 'cart']));



