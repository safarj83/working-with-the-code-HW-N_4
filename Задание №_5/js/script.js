/*Задание №_5 */
function multiplyIfNumbers(a, b) {
    // Проверяем, являются ли оба параметра числами
    if (isNaN(a) || isNaN(b)) {
        return 'Одно или оба значения не являются числом';
    }
    // Если оба числа, возвращаем их произведение
    return a * b;
}

// Примеры использования:
console.log(multiplyIfNumbers(3, 4)); // 12
console.log(multiplyIfNumbers('a', 4)); // 'Одно или оба значения не являются числом'
console.log(multiplyIfNumbers(5, 'b')); // 'Одно или оба значения не являются числом'


