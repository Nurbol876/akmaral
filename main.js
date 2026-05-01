document.addEventListener('DOMContentLoaded', () => {
    const gradeButtons = document.querySelectorAll('.grade-btn');
    const questionEl = document.getElementById('question');
    const answerInput = document.getElementById('answer');
    const checkBtn = document.getElementById('check-btn');
    const nextBtn = document.getElementById('next-btn');
    const feedbackEl = document.getElementById('feedback');

    let currentGrade = 2;
    let correctAnswer = 0;

    // Вспомогательная функция для случайных чисел
    const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    // Генератор задач в зависимости от класса
    function generateTask() {
        let num1, num2, operator;

        if (currentGrade === 2) {
            // 2 класс: Сложение и вычитание до 100
            operator = Math.random() > 0.5 ? '+' : '-';
            if (operator === '+') {
                num1 = getRandomInt(10, 50);
                num2 = getRandomInt(10, 49);
                correctAnswer = num1 + num2;
            } else {
                num1 = getRandomInt(20, 100);
                num2 = getRandomInt(10, num1 - 1); // Чтобы не было отрицательных
                correctAnswer = num1 - num2;
            }
        } else if (currentGrade === 3) {
            // 3 класс: Таблица умножения и деления, сложение до 500
            const ops = ['+', '-', '*', '/'];
            operator = ops[getRandomInt(0, 3)];

            if (operator === '*') {
                num1 = getRandomInt(2, 10);
                num2 = getRandomInt(2, 10);
                correctAnswer = num1 * num2;
            } else if (operator === '/') {
                num2 = getRandomInt(2, 10);
                correctAnswer = getRandomInt(2, 10);
                num1 = correctAnswer * num2; // Гарантируем деление без остатка
            } else if (operator === '+') {
                num1 = getRandomInt(100, 300);
                num2 = getRandomInt(50, 200);
                correctAnswer = num1 + num2;
            } else {
                num1 = getRandomInt(200, 500);
                num2 = getRandomInt(50, num1 - 10);
                correctAnswer = num1 - num2;
            }
        } else if (currentGrade === 4) {
            // 4 класс: Умножение двузначных на однозначные, вычитание до 1000
            const ops = ['+', '-', '*', '/'];
            operator = ops[getRandomInt(0, 3)];

            if (operator === '*') {
                num1 = getRandomInt(11, 30);
                num2 = getRandomInt(3, 9);
                correctAnswer = num1 * num2;
            } else if (operator === '/') {
                num2 = getRandomInt(3, 12);
                correctAnswer = getRandomInt(11, 25);
                num1 = correctAnswer * num2;
            } else if (operator === '+') {
                num1 = getRandomInt(200, 600);
                num2 = getRandomInt(150, 399);
                correctAnswer = num1 + num2;
            } else {
                num1 = getRandomInt(500, 1000);
                num2 = getRandomInt(100, num1 - 50);
                correctAnswer = num1 - num2;
            }
        }

        // Вывод задачи на экран
        let operatorSymbol = operator;
        if (operator === '*') operatorSymbol = '×';
        if (operator === '/') operatorSymbol = ':';

        questionEl.textContent = `${num1} ${operatorSymbol} ${num2} = ?`;

        // Сброс интерфейса
        answerInput.value = '';
        answerInput.disabled = false;
        answerInput.focus();
        feedbackEl.textContent = '';
        feedbackEl.className = 'feedback';
        checkBtn.classList.remove('hidden');
        nextBtn.classList.add('hidden');
    }

    // Проверка ответа
    function checkAnswer() {
        const userAnswer = parseInt(answerInput.value, 10);

        if (isNaN(userAnswer)) {
            feedbackEl.textContent = 'Введи число!';
            feedbackEl.className = 'feedback wrong';
            return;
        }

        if (userAnswer === correctAnswer) {
            feedbackEl.textContent = 'Правильно! Молодец! 🎉';
            feedbackEl.className = 'feedback correct';
            answerInput.disabled = true;
            checkBtn.classList.add('hidden');
            nextBtn.classList.remove('hidden');
            nextBtn.focus();
        } else {
            feedbackEl.textContent = 'Ошибка. Попробуй еще раз! 🧐';
            feedbackEl.className = 'feedback wrong';
            answerInput.value = '';
            answerInput.focus();
        }
    }

    // Обработчики для выбора класса
    gradeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            gradeButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentGrade = parseInt(e.target.dataset.grade, 10);
            generateTask();
        });
    });

    // Обработчики кнопок и Enter
    checkBtn.addEventListener('click', checkAnswer);
    nextBtn.addEventListener('click', generateTask);

    answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });

    // Запуск первой задачи при загрузке
    generateTask();
});