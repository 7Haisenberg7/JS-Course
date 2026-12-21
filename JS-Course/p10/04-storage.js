    localStorage.clear();
    localStorage.setItem('currency', 'RUB');
    localStorage.setItem('count', 5);
    localStorage.setItem('cart', [7.12]);
    localStorage.setItem('user', {name: 'Анна'});
    console.log('Записей:', localStorage.length);
    for (let i =0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const value =localStorage.getItem(key);
        console.log(key, '=', JSON.stringify(value), typeof value);
    }
    console.log('Нет такого ключа:', localStorage.getItem('nope'));
    localStorage.removeItem('count');
    console.log('После Removeitem:', localStorage.length);