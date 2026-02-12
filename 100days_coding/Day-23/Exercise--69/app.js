// This function divides two numbers and finds the quotient and remainder
function divideAndRemainder(dividend, divisor) {
    // Calculates the quotient and remainder
    var quotient = Math.floor(dividend / divisor);
    var remainder = dividend % divisor;
    // Returns both in an object
    return { quotient: quotient, remainder: remainder };
}
console.log(divideAndRemainder(15, 7));
// It shows how many times 7 goes into 15, and what's left over.
console.log(divideAndRemainder(45, 5));
// It shows how many times 5 goes into 45, and what's left over.
