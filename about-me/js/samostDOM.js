console.log('Самостоятельная работа DOM подключена');
const courseName = 'JavaScript';
const studentName = 'София Семенова';
const studentGroup = 'ИС-2К-25';
const topicsCount = 5;
document.querySelector('#course-name').textContent = `Название курса: ${courseName}`;

document.querySelector('#student-info').textContent = `Студент: ${studentName}, группа: ${studentGroup}`;

document.querySelector('#topics-count').textContent = `Изучено тем JavaScript: ${topicsCount}`;
const completionMessage = document.querySelector('#completion-message');

completionMessage.textContent = 'Практическая работа завершена';
completionMessage.classList.add('success');