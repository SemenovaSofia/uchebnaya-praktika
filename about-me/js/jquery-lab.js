console.log('jQuery подключена');
console.log('Версия:', $.fn.jquery);

// =====================================
// ЗАДАЧА 1. ИЗМЕНЕНИЕ ТЕКСТА
// =====================================

$('#change-btn').click(function () {

    $('#message').text('Я изучаю jQuery');

    $('#message').css('color', 'green');

    $('#message').css('font-size', '20px');

});

// =====================================
// ЗАДАЧА 2. СКРЫТИЕ И ПОКАЗ БЛОКА
// =====================================

$('#hide-btn').click(function () {
    $('#info-box').hide();
});

$('#show-btn').click(function () {
    $('#info-box').show();
});

$('#toggle-btn').click(function () {
    $('#info-box').toggle();
});

// =====================================
// ЗАДАЧА 3. ПРИВЕТСТВИЕ ПОЛЬЗОВАТЕЛЯ
// =====================================

$('#hello-btn').click(function () {

    const name = $('#name-input').val().trim();

    if (name.length < 2) {

        $('#hello-result')
            .text('Введите имя')
            .css('color', 'red');

    } else {

        $('#hello-result')
            .text('Привет, ' + name + '!')
            .css('color', 'green');

    }

});

// =====================================
// ЗАДАЧА 4. ПОЛУЧЕНИЕ ДАННЫХ ЧЕРЕЗ AJAX
// =====================================

$('#load-btn').click(function () {

    $('#users').text('Загрузка...');

    $.ajax({

        url: 'https://jsonplaceholder.typicode.com/users',

        method: 'GET',

        success: function (users) {

            $('#users').empty();

            $('#users').append(
                $('<p>').text('Всего пользователей: ' + users.length)
            );

            for (const user of users) {

                const card = $('<div>').addClass('card');

                card.css('background-color', '#e6f2ff');

                $('<h3>')
                    .text(user.name)
                    .appendTo(card);

                $('<p>')
                    .text('Email: ' + user.email)
                    .appendTo(card);

                $('<p>')
                    .text('Телефон: ' + user.phone)
                    .appendTo(card);

                $('<p>')
                    .text('Город: ' + user.address.city)
                    .appendTo(card);

                $('#users').append(card);

            }

        },

        error: function () {

            $('#users').text('Ошибка загрузки');

        }

    });

});

// =====================================
// ИТОГОВОЕ ЗАДАНИЕ. ИНФОРМАЦИЯ О КУРСЕ
// =====================================

const courseSection = $('<section>');

const courseTitle = $('<h2>')
    .text('Информация о курсе');

const courseButton = $('<button>')
    .text('Показать / скрыть');

const courseInfo = $('<div>');

courseInfo.hide();

courseInfo.append(
    $('<p>').text('Дисциплина: хз'),
    $('<p>').text('Группа: ИС-2К-25'),
    $('<p>').text('Студент: Семенова София')
);

courseSection.append(
    courseTitle,
    courseButton,
    courseInfo
);

$('body').append(courseSection);

courseButton.click(function () {

    courseInfo.toggle();

});