     const KEY = 'shop.cart';
        function loadCart() {
        try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : { items: [] };
        } catch (err) {
        console.warn('не удалось прочитать корзину:', err.message);
        return { items: [] };
        }
    }
        function saveCart(cart) {
        try {
        localStorage.setItem(KEY, JSON.stringify(cart));
        } catch (err) {
        console.warn('не удалось сохранить корзину:', err.message);
        }
    }
        let cart = loadCart();
        const countEl = document.getElementById('count'); 
        function render() {
        countEl.textContent = cart.items.length;
    } 
        document.getElementById('add').addEventListener('click', () => {
        cart = { items: [...cart.items, { id: 7, addedAt: Date.now() }] };
        saveCart(cart);
        render();
        });
        document.getElementById('reset').addEventListener('click', () => {
        cart = { items: [] };
        saveCart(cart);
        render();
        });
        render();
        console.log('загружено товаров:', cart.items.length);
        localStorage.setItem('shop.cart', '{сломано')
        localStorage.setItem('seen', 'да');
        sessionStorage.setItem('seen', 'да');
        [localStorage.getItem('seen'), sessionStorage.getItem('seen')]
       window.addEventListener('storage', (e) => {
        if (e.key !== KEY) return;
        console.log('другая вкладка изменила корзину:', e.oldValue === null ? 'пусто' : JSON.parse(e.oldValue).items.length, '->', JSON.parse(e.newValue).items.length);
        cart = loadCart();
        render();
        });


