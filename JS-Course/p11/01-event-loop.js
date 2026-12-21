    console.log('A');
    setTimeout(() => console.log('B: таймер'), 0);
    Promise.resolve().then(() => console.log('C: then 1'));
    queueMicrotask(() => console.log('D: микрозадача'));
    setTimeout(() => {
    console.log('E: таймер 2');
    Promise.resolve().then(() => console.log('F: then внутри таймера'));
    }, 0);
    Promise.resolve().then(() => {
    console.log('G: then 2');
    setTimeout(() => console.log('H: таймер из then'), 0);
    });
    console.log('I');
