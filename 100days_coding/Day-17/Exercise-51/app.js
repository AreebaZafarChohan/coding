// Original function for calculating the area of a rectangle
function calculatedArea(width, height) {
    return width * height;
}
// Refactored into an arrow function
var calculatedAreaArrow = function (width, height) { return height * width; };
console.log(calculatedArea(7, 15));
console.log(calculatedAreaArrow(5, 9));
