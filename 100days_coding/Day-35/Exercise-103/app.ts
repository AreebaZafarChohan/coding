// Question 103: Write a function that returns a random boolean value, true or false.

function randomBoolean(): boolean {
    return Math.random() > 0.5;  // Returns true if the random number is greater than 0.5
}

console.log(randomBoolean());