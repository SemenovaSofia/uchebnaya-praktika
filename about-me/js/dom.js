console.log('DOM подключён');
// Задача 1. Изменение текста

const mainTitle = document.querySelector('#main-title');
mainTitle.textContent = 'Моя первая работа с DOM';

const message = document.querySelector('#message');
message.textContent = 'Теперь я умею изменять содержимое страницы!';
// Дополнение к задаче 1

mainTitle.textContent = 'Практическая работа — Семенова София';

const studentHeading = document.querySelector('#main-student');
studentHeading.textContent = 'ИС-2К-25';

console.log(mainTitle.textContent);
// Задача 2. Электронная визитка

const studentName = 'Семенова София';
const studentGroup = 'ИС-2К-25';

document.querySelector('#student-name').textContent = `Студент: ${studentName}`;

document.querySelector('#student-group').textContent = `Группа: ${studentGroup}`;
// Дополнение к задаче 2

const studentAge = '17';
const studentLanguage = 'JavaScript';

document.querySelector('#student-age').textContent = `Возраст: ${studentAge}`;

document.querySelector('#student-language').textContent = `Любимый язык программирования: ${studentLanguage}`;
// Задача 3. Изменение стилей

const productCard = document.querySelector('#product-card');

productCard.style.backgroundColor = '#e8f4ff';
productCard.style.padding = '20px';
productCard.style.border = '2px solid blue';
productCard.style.borderRadius = '10px';

const productPrice = document.querySelector('#product-price');

productPrice.style.color = 'green';
productPrice.style.fontWeight = 'bold';
// Дополнительное оформление карточки

productCard.style.backgroundColor = '#fff3cd';
productCard.style.padding = '25px';
productCard.style.width = '300px';

productPrice.style.fontSize = '24px';

const productName = document.querySelector('#product-name');
productName.style.color = 'blue';
// Задача 4. Работа со списком

const items = document.querySelectorAll('#subjects li');

console.log('Количество предметов:', items.length);

for (const item of items) {
    item.style.color = 'darkblue';
    item.style.fontSize = '20px';
}

// Изменяем первый предмет
items[0].textContent = 'Веб-разработка';
// Дополнение к задаче 4

items[items.length - 1].style.fontWeight = 'bold';
// Задача 5. Управление классами
const statusText = document.querySelector('#status');
statusText.classList.add('success');
statusText.textContent = 'Статус: выполнено';