// Question 96: Demonstrate how to use the .reduce() method to calculate the sum of all numbers in an array.
// This function calculates the sum of all numbers in an array
function sumAllNumbers(numbers) {
    return numbers.reduce(function (acc, currentNumber) { return acc + currentNumber; }, 0);
}
var numbers = [1, 2, 3, 4, 5, 6, 7];
console.log(sumAllNumbers(numbers));
// It adds up all the numbers in the array, resulting in a single sum value.
