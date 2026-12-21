console.log('1: Старт'); 

setTimeout(() => console.log('2: setTimeout 0'), 0); 
async function runAsync() {
    console.log('3: Внутри async до await');
    await Promise.resolve();
    console.log('4: Внутри async после await'); 
}
runAsync();
queueMicrotask(() => console.log('5: queueMicrotask')); 
Promise.resolve().then(() => console.log('6: Promise.then')); 
console.log('7: Финиш'); 
