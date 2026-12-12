console.log('Проверка формы подключена');
// Задача 1. Проверка имени

const form = document.querySelector('#registration-form');
const nameInput = document.querySelector('#student-name');
const emailInput = document.querySelector('#student-email');
const passwordInput = document.querySelector('#student-password');
const result = document.querySelector('#result');

form.addEventListener('submit', function (event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Проверка имени
    if (name === '') {
        result.textContent = 'Введите имя';
        result.className = 'error';
        return;
    }

    if (name.length < 2) {
        result.textContent = 'Имя слишком короткое';
        result.className = 'error';
        return;
    }

    if (name.length > 30) {
        result.textContent = 'Имя слишком длинное';
        result.className = 'error';
        return;
    }

    // Проверка email
    if (email === '') {
        result.textContent = 'Введите email';
        result.className = 'error';
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        result.textContent = 'Неверный email';
        result.className = 'error';
        return;
    }

    // Проверка пароля
    if (password.trim() === '') {
        result.textContent = 'Введите пароль';
        result.className = 'error';
        return;
    }

    if (password.length < 6) {
        result.textContent = 'Пароль слишком короткий';
        result.className = 'error';
        return;
    }

    // Успешная проверка
    result.textContent =
        `Данные проверены. Пользователь: ${name}, email: ${email}`;

    result.className = 'success';

});
// Задача 3. Сохранение имени через localStorage

const saveNameBtn = document.querySelector('#save-name');
const showNameBtn = document.querySelector('#show-name');
const deleteNameBtn = document.querySelector('#delete-name');
const savedResult = document.querySelector('#saved-result');

saveNameBtn.addEventListener('click', function () {
    const name = nameInput.value.trim();

    if (name === '') {
        savedResult.textContent = 'Сначала введите имя';
        return;
    }

    localStorage.setItem('studentName', name);
    savedResult.textContent = 'Имя сохранено!';
});

showNameBtn.addEventListener('click', function () {
    const savedName = localStorage.getItem('studentName');

    if (savedName === null) {
        savedResult.textContent = 'Имя не сохранено';
        return;
    }

    savedResult.textContent = `Сохранённое имя: ${savedName}`;
});

deleteNameBtn.addEventListener('click', function () {
    localStorage.removeItem('studentName');
    savedResult.textContent = 'Имя удалено';
});
// Дополнительное задание. Сохранение учебной группы

const groupInput = document.querySelector('#group-input');
const saveGroupBtn = document.querySelector('#save-group');
const showGroupBtn = document.querySelector('#show-group');
const groupResult = document.querySelector('#group-result');

saveGroupBtn.addEventListener('click', function () {
    const group = groupInput.value.trim();

    if (group === '') {
        groupResult.textContent = 'Введите название группы';
        return;
    }

    localStorage.setItem('studentGroup', group);
    groupResult.textContent = 'Группа сохранена!';
});

showGroupBtn.addEventListener('click', function () {
    const savedGroup = localStorage.getItem('studentGroup');

    if (savedGroup === null) {
        groupResult.textContent = 'Группа не сохранена';
        return;
    }

    groupResult.textContent = `Сохранённая группа: ${savedGroup}`;
});
// Задача 4. Переключение темы

const themeBtn = document.querySelector('#theme-btn');
const themeResult = document.querySelector('#theme-result');

// Проверяем сохранённую тему
const theme = localStorage.getItem('theme');

if (theme === 'dark') {
    document.body.classList.add('dark');
    themeResult.textContent = 'Тёмная тема включена';
} else {
    themeResult.textContent = 'Светлая тема включена';
}

// Переключаем тему
themeBtn.addEventListener('click', function () {

    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeResult.textContent = 'Тёмная тема включена';
    } else {
        localStorage.setItem('theme', 'light');
        themeResult.textContent = 'Светлая тема включена';
    }

});
// Самостоятельная работа. Мои настройки

const languageInput = document.querySelector('#language-input');
const saveLanguageBtn = document.querySelector('#save-language');
const loadLanguageBtn = document.querySelector('#load-language');
const clearLanguageBtn = document.querySelector('#clear-language');
const languageResult = document.querySelector('#language-result');

// Сохранить язык
saveLanguageBtn.addEventListener('click', function () {
    const language = languageInput.value.trim();

    if (language === '') {
        languageResult.textContent = 'Введите название языка';
        return;
    }

    localStorage.setItem('favoriteLanguage', language);
    languageResult.textContent = 'Язык сохранён!';
});

// Загрузить язык
loadLanguageBtn.addEventListener('click', function () {
    const language = localStorage.getItem('favoriteLanguage');

    if (language === null) {
        languageResult.textContent = 'Сохранённый язык не найден';
        return;
    }

    languageInput.value = language;
    languageResult.textContent = `Ваш любимый язык: ${language}`;
});

// Очистить сохранённый язык
clearLanguageBtn.addEventListener('click', function () {
    localStorage.removeItem('favoriteLanguage');
    languageInput.value = '';
    languageResult.textContent = 'Сохранённый язык удалён';
});