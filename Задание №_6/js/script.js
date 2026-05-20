/*Задание №_6 */
function cubeNumber() {
    const input = prompt('Введите число:');
    const num = parseFloat(input);

    // Проверяем, является ли введённое значение числом
    if (isNaN(num)) {
        return 'Переданный параметр не является числом';
    }

    const cube = num ** 3;
    return `${num} в кубе равняется ${cube}`;
}

// Проверка работы функции с числами от 0 до 10:
for (let i = 0; i <= 10; i++) {
    console.log(cubeNumber());
}
