// Original function for calculating the area of a rectangle
function calculatedArea(width: number, height: number): number {
    return width * height;
}
// Refactored into an arrow function

let calculatedAreaArrow = (width: number, height: number): number => height * width;

console.log(calculatedArea(7,15));
console.log(calculatedAreaArrow(5,9));
