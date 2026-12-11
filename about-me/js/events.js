console.log('Обработчики событий подключены');
// Задача 1. Обработка нажатия
const helloBtn = document.querySelector('#hello-btn');
const helloResult = document.querySelector('#hello-result');

helloBtn.addEventListener('click', function () {
    helloResult.textContent = 'Привет, студент!';
});
helloResult.style.color = 'green';
helloBtn.textContent = 'Уже нажато';
// Задача 2. Счётчик
let count = 0;

const counter = document.querySelector('#counter');
const plusBtn = document.querySelector('#plus-btn');
const minusBtn = document.querySelector('#minus-btn');
const resetBtn = document.querySelector('#reset-btn');
const plusFiveBtn = document.querySelector('#plus-five-btn');

plusBtn.addEventListener('click', function () {
    count++;
    counter.textContent = count;
});

minusBtn.addEventListener('click', function () {
    count--;
    counter.textContent = count;
});

resetBtn.addEventListener('click', function () {
    count = 0;
    counter.textContent = count;
});
plusFiveBtn.addEventListener('click', function () {
    count += 5;
    counter.textContent = count;
});
// Задача 3. Приветствие
const nameInput = document.querySelector('#name-input');
const nameResult = document.querySelector('#name-result');

nameInput.addEventListener('input', function () {
    const name = nameInput.value;
const length = name.length;
    if (name.trim() === '') {
        nameResult.textContent = 'Введите ваше имя';
    } else {
        nameResult.textContent = 'Привет, ' + name + '! Символов: ' + length;
    }
});
// Задача 4. Изменение оформления
const colorBox = document.querySelector('#color-box');
const colorBtn = document.querySelector('#color-btn');

let isBlue = false;

colorBtn.addEventListener('click', function () {
    if (isBlue) {
        colorBox.style.backgroundColor = 'white';
        colorBox.textContent = 'Цвет выключен';
        colorBox.style.color = 'black';
        isBlue = false;
    } else {
        colorBox.style.backgroundColor = 'lightblue';
        colorBox.textContent = 'Цвет включён';
        colorBox.style.color = 'darkblue';
        isBlue = true;
    }
});
// Задача 5. Проверка формы
const feedbackForm = document.querySelector('#feedback-form');
const feedbackName = document.querySelector('#feedback-name');
const feedbackAge = document.querySelector('#feedback-age');
const formResult = document.querySelector('#form-result');

feedbackForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = feedbackName.value.trim();
    const age = Number(feedbackAge.value);
    if (name === '' || feedbackAge.value.trim() === '') {
        formResult.textContent = 'Ошибка: заполните имя и возраст!';
        formResult.style.color = 'red';
    } else {
        formResult.textContent = 'Спасибо, ' + name + '! Возраст: ' + age + '. Форма отправлена.';
        formResult.style.color = 'green';
    }
});