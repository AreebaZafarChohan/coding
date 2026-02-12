//Question 95: Write a function that uses the .filter() method to return an array of numbers greater than 10.
// This function filters an array, keeping only numbers greater than 10
function filterGreaterThanTen(numbers) {
    return numbers.filter(function (number) { return (number > 10); });
}
var numbers = [12, 5, 7, 15, 86, 10, 157];
console.log(numbers); // Before filter
console.log(filterGreaterThanTen(numbers)); // After filter
// The new array contains only the numbers that are greater than 10.
