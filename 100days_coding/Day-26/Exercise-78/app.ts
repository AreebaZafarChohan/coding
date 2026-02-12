// Function Expressions vs. Function Declarations

// This is a function expression for squaring a number and it stores in a variable 

let squareExpression = function (number: number): number {
    return number * number;
}

// Function declaration for squaring a number
function squareFunction(number: number): number {
    return number * number;
}

// Using both functions to square the number 7
console.log(squareExpression(7));
console.log(squareFunction(7));

// Both methods give us the same result, showing two different ways to create functions that do the same thing.

