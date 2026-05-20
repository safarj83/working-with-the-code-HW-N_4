/*Задание №_4 */
function greetByAge() {
    const age = parseInt(prompt('Сколько вам лет?'), 10);

    if (isNaN(age) || age < 0) {
        console.log('Вы ввели неправильное значение');
    } else if (age >= 0 && age <= 12) {
        console.log('Привет, друг!');
    } else {
        console.log('Добро пожаловать!');
    }
}

// Пример использования:
greetByAge();


