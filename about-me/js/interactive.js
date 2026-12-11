console.log('Интерактивная страница подключена');
// Задача 1. Создание элементов

const container = document.querySelector('#container');

const newParagraph = document.createElement('p');
newParagraph.textContent = 'Этот абзац создан с помощью JavaScript';
container.append(newParagraph);

// Дополнительное задание
const myParagraph = document.createElement('p');
myParagraph.textContent = 'Моё имя: София. Моя группа: ИС-2К-25';
container.append(myParagraph);

const heading = document.createElement('h3');
heading.textContent = 'Мои навыки';
heading.style.color = 'blue';
container.append(heading);

// Задача 2. Интерактивный список дел

const taskInput = document.querySelector('#task-input');
const addTaskBtn = document.querySelector('#add-task');
const taskList = document.querySelector('#task-list');

addTaskBtn.addEventListener('click', function () {

    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Введите название задачи');
        return;
    }

    const li = document.createElement('li');
    li.textContent = taskText + ' ';

    // Кнопка «Выполнено»
    const doneBtn = document.createElement('button');
    doneBtn.textContent = 'Выполнено';

    doneBtn.addEventListener('click', function () {
        li.classList.toggle('completed');
    });

    // Кнопка «Удалить»
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click', function () {
        li.remove();
    });

    li.append(doneBtn);
    li.append(deleteBtn);
    taskList.append(li);

    taskInput.value = '';
});
// Задача 3. Аккордеон «Вопросы и ответы»

const questions = document.querySelectorAll('.question');

for (const question of questions) {

    question.addEventListener('click', function () {

        const answer = question.nextElementSibling;

        answer.classList.toggle('open');
    });
}

// Задача 4. Слайдер изображений

const images = [
    'img/slide1.jpg',
    'img/slide2.jpg',
    'img/slide3.jpg',
    'img/slide4.jpg'
];

let currentSlide = 0;

const sliderImage = document.querySelector('#slider-image');
const slideNumber = document.querySelector('#slide-number');
const nextBtn = document.querySelector('#next-slide');
const prevBtn = document.querySelector('#prev-slide');

// Оформление изображения
sliderImage.style.width = '400px';
sliderImage.style.border = '2px solid black';

function showSlide() {
    sliderImage.src = images[currentSlide];

    slideNumber.textContent =
        `Слайд ${currentSlide + 1} из ${images.length}`;
}

// Кнопка «Вперёд»
nextBtn.addEventListener('click', function () {

    currentSlide++;

    if (currentSlide >= images.length) {
        currentSlide = 0;
    }

    showSlide();
});

// Кнопка «Назад»
prevBtn.addEventListener('click', function () {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = images.length - 1;
    }

    showSlide();
});

// Показываем первое изображение
showSlide();