console.log('Скрипт подключён');

const fullName = 'Семенова София';
const group = 'ИС-2К-25';
const city = 'Чебоксары';

console.log('Имя:', fullName);
console.log('Группа:', group);
console.log('Город:', city);

console.log(typeof 42);
console.log('5' + 5);
console.log('5' - 2);
console.log(Number('abc'));

const a = 17;
const b = 5;

console.log('Сложение:', a + b);
console.log('Вычитание:', a - b);
console.log('Умножение:', a * b);
console.log('Деление:', a / b);
console.log('Остаток:', a % b);
console.log('Округление:', (a / b).toFixed(2));
console.log('Целая часть:', Math.floor(a / b));

const price = 1200;
const discount = 15;

const discountAmount = price * discount / 100;
const finalPrice = price - discountAmount;

console.log('Размер скидки:', discountAmount);
console.log('Цена со скидкой:', finalPrice);

const phrase = 'Я изучаю JavaScript';

console.log('Длина строки:', phrase.length);
console.log('Первые пять символов:', phrase.slice(0, 5));
console.log('Заглавными буквами:', phrase.toUpperCase());
console.log('Есть ли слово JavaScript:', phrase.includes('JavaScript'));