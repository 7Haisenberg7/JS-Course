    for (const id of ['outer', 'inner', 'deep']) {
        const el = document.getElementById(id);
        el.addEventListener('click', () => console.log('Погружение:', id), {capture:true});
        el.addEventListener('click', () => console.log('Всплытие:', id));
    }
    document.getElementById('inner').addEventListener('click', (e) => {
    e.stopPropagation();
    console.log('inner остановил всплытие');
});
