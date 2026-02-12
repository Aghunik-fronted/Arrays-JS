let queue = ['Иван', 'Мария', 'Петр'];

queue.push('Анна');
queue.shift();
queue.unshift('Олег');

console.log(queue);
console.log(`Количество людей в очереди: ${queue.length}`);


const callStack = [];

callStack.push('login');
callStack.push( 'validate');
callStack.push( 'save');
callStack.unshift();

callStack.pop();
const lastCalled = callStack.pop();

console.log("Текущий стек:", callStack); 
console.log("Последняя вызванная функция:", lastCalled);


const busStop = ['Анна', 'Борис'];
busStop.push('Виктор');
busStop.push('Галина');
busStop.shift();
busStop.length = 0;

console.log(busStop);
console.log(`Автобус уехал. Пассажиров: ${busStop.length}`);

const shoppingList = ['хлеб', 'молоко'];

shoppingList.push('яйцо');
shoppingList.unshift('масло');
shoppingList.pop();
shoppingList.shift();
console.log(shoppingList);
console.log(`Итоговый список: ${shoppingList} `);

