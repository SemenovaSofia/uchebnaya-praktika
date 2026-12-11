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
// ===== Пара 22: условия и циклы =====
// Задача 5. Чётное или нечётное, знак числа

const number = 17;

if (number % 2 === 0) {
    console.log(number + ' — чётное');
} else {
    console.log(number + ' — нечётное');
}

if (number > 0) {
    console.log('Положительное');
} else if (number < 0) {
    console.log('Отрицательное');
} else {
    console.log('Ноль');
}
// Задача 6. Оценка по баллам

const score = 78;
let mark;

if (score < 0 || score > 100) {
    console.log('Баллы должны быть от 0 до 100');
} else if (score >= 90) {
    mark = 5;
} else if (score >= 75) {
    mark = 4;
} else if (score >= 60) {
    mark = 3;
} else {
    mark = 2;
}

if (score >= 0 && score <= 100) {
    console.log(`Баллов: ${score}, оценка: ${mark}`);
}
// Задача 7. День недели

const dayNumber = 3;
let dayName;

switch (dayNumber) {
    case 1:
        dayName = 'понедельник';
        break;
    case 2:
        dayName = 'вторник';
        break;
    case 3:
        dayName = 'среда';
        break;
    case 4:
        dayName = 'четверг';
        break;
    case 5:
        dayName = 'пятница';
        break;
    case 6:
        dayName = 'суббота';
        break;
    case 7:
        dayName = 'воскресенье';
        break;
    default:
        dayName = 'такого дня нет';
}

console.log(`День ${dayNumber}: ${dayName}`);
// Задача 8. Циклы

// Таблица умножения на 7
for (let i = 1; i <= 10; i++) {
    console.log(`7 × ${i} = ${7 * i}`);
}

// Сумма чисел от 1 до 5
let sum = 0;

for (let k = 1; k <= 5; k++) {
    sum += k;
}

console.log('Сумма:', sum);

// Пропуск чисел и остановка цикла
for (let n = 1; n <= 10; n++) {
    if (n === 3) {
        continue;
    }

    if (n === 8) {
        break;
    }

    console.log(n);
}

// Цикл while
let count = 1;

while (count <= 5) {
    console.log('Число:', count);
    count++;
}
// Дополнительное задание. Таблица умножения на 7

for (let i = 1; i <= 10; i++) {
    console.log(`7 × ${i} = ${7 * i}`);
}
// ===== Пара 23: функции и массивы =====
// Задача 9. Функции

// Функция приветствия
function greet(name) {
    return `Привет, ${name}!`;
}

console.log(greet('Анна'));
console.log(greet('Пётр'));

// Функция проверки чётности
function isEven(number) {
    return number % 2 === 0;
}

console.log(isEven(10));
console.log(isEven(7));

// Область видимости
function test() {
    const inside = 'внутри';
    console.log(inside);
}

test();
// console.log(inside);
// Задача 10. Стрелочные функции

const square = (x) => x * x;
const celsiusToFahrenheit = (c) => c * 9 / 5 + 32;
const addNumbers = (a, b) => a + b;

console.log(square(7));
console.log(celsiusToFahrenheit(20));
console.log(addNumbers(2, 3));
// Задача 11. Массивы

const subjects23 = ['Математика', 'Информатика', 'Физика'];

console.log('Количество предметов:', subjects23.length);
console.log('Первый предмет:', subjects23[0]);
console.log('Последний предмет:', subjects23[subjects23.length - 1]);

subjects23.push('История');
console.log('Все предметы:', subjects23);

const removedSubject = subjects23.pop();
console.log('Удалили:', removedSubject);

// Средняя и лучшая оценка
const grades23 = [5, 4, 3, 5, 4];

function getAverage(list) {
    const total = list.reduce((sum, grade) => sum + grade, 0);
    return total / list.length;
}

console.log('Средняя оценка:', getAverage(grades23).toFixed(2));
console.log('Лучшая оценка:', Math.max(...grades23));
// Задача 12. map и filter

const numbers23 = [3, 8, 12, 5, 20, 1];

const doubled = numbers23.map((x) => x * 2);
const big = numbers23.filter((x) => x > 5);

console.log('Удвоенные числа:', doubled);
console.log('Числа больше 5:', big);
console.log('Исходный массив:', numbers23);
// Самостоятельная часть пары 23

function analyzeGrades(list) {
console.log('Количество оценок:', list.length);
    console.log('Средний балл:', getAverage(list).toFixed(2));

    const twos = list.filter((grade) => grade === 2);
    console.log('Количество двоек:', twos.length);
}
    analyzeGrades([5, 4, 2, 3, 5, 2, 4]);