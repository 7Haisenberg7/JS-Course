    console.log('origin:', location.origin);
    localStorage.clear();
    const chunk = 'x'.repeat(512 * 1024);
    let saved =0;
    try {
        for( let i= 0; i < 40; i++) {
            localStorage.setItem('big' + i, chunk);
            saved++;
        }
    } catch (err) {
        console.log(err.name, '|Записано блоков:', saved, '| Примерно', saved /2, 'Млн символов');
    }
    localStorage.clear();