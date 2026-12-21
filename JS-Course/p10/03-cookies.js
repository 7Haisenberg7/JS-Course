    console.log('при загрузке:', JSON.stringify(document.cookie));
    document.cookie='currency=RUB';
    document.cookie='theme=dark';
    console.log('После записи:', document.cookie);
    document.cookie='theme=light';
    console.log('После изменения:', document.cookie);
    document.cookie = 'consent=yes; max-age=' + 60 * 60 * 24 * 30 + '; path=/; SameSite=Lax';
    document.cookie = 'promo=SALE10; max-age=0';   
    console.log('с атрибутами:', document.cookie);
    function setCookie(name, value, days = 30) {
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; max-age=${days * 86400}; path=/; SameSite=Lax`;
}
function getCookie(name) {
    for (const pair of document.cookie.split('; ')) {
        const [key, ...rest] = pair.split('=');
        if (decodeURIComponent(key) === name) return decodeURIComponent(rest.join('='));
    }
    return null;
}
function deleteCookie(name) {
    document.cookie = `${encodeURIComponent(name)}=; max-age=0; path=/`;
}
setCookie('city', 'Нижний Новгород; центр');
console.log('в строке cookie:', document.cookie);
console.log('getCookie:', getCookie('city'), '| нет такой:', getCookie('nope'));
deleteCookie('city');
console.log('после удаления:', getCookie('city'));

