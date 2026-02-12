// Question 105: Simulate a dice roll using JavaScript and return a random integer between 1 and 6.

// This function simulates rolling a dice and returns a number between 1 and 6
function diceRoll(): number {
    return Math.floor(Math.random() * 6) + 1;   // calculates a random integer between 1 and 6
}

console.log(diceRoll()); // Outputs a random number between 1 and 6
