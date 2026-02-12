// This function divides two numbers and finds the quotient and remainder
function divideAndRemainder(dividend: number, divisor: number): { quotient: number; remainder: number} {
    // Calculates the quotient and remainder
    let quotient = Math.floor(dividend / divisor);
    let remainder = dividend % divisor;

    // Returns both in an object
    return {quotient, remainder};
}

console.log(divideAndRemainder(15,7));
// It shows how many times 7 goes into 15, and what's left over.

console.log(divideAndRemainder(45,5));
// It shows how many times 5 goes into 45, and what's left over.