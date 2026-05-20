/*Задание №_7 */
const circle1 = {
    radius: 5,
    getArea: function() {
        return Math.PI * this.radius ** 2;
    },
    getPerimeter: function() {
        return 2 * Math.PI * this.radius;
    }
};

const circle2 = {
    radius: 10,
    getArea: function() {
        return Math.PI * this.radius ** 2;
    },
    getPerimeter: function() {
        return 2 * Math.PI * this.radius;
    }
};

// Примеры использования:
console.log(`Площадь circle1: ${circle1.getArea()}`); // Площадь круга с радиусом 5
console.log(`Периметр circle1: ${circle1.getPerimeter()}`); // Периметр круга с радиусом 5

console.log(`Площадь circle2: ${circle2.getArea()}`); // Площадь круга с радиусом 10
console.log(`Периметр circle2: ${circle2.getPerimeter()}`); // Периметр круга с радиусом 10


