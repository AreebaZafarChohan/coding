/* Question 88: Rounding to the Nearest Integer: 
Write a function that takes a decimal number as input and returns the number rounded to the nearest integer. */

// This function rounds a decimal number to the nearest whole number
function roundNumber(num: number): number {
    return Math.round(num); // Math.round function round the decimal to the nearest integer
}

console.log(roundNumber(5.3));
console.log(roundNumber(6.78436));
console.log(roundNumber(15.12563));

