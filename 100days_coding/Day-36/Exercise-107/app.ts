// Question 107: Write a condition using logical operators that checks if a number is divisible by both 2 and 3.


// This function checks that if number is divisible by both 2 and 3.
function divisibleByTwoAndThree(number: number): boolean {
    return (number % 2 === 0) && (number % 3 === 0);
    // Condition to check that number is divisible by both 2 and 3.
}

console.log(divisibleByTwoAndThree(7));
console.log(divisibleByTwoAndThree(6));