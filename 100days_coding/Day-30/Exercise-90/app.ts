/* Question 90: Checking if a Value is NaN: 
Demonstrate how to check if a variable's value is NaN (Not a Number) and return a boolean result. */

// This function checks if a value is Not a Number (NaN)
function valueIsNAN(value: any): boolean {
    return isNaN(value); // If value is not a number it returns true 
}

console.log(valueIsNAN("Areeba"));
console.log(valueIsNAN(715));
console.log(valueIsNAN(true));

// This way, we can guard against unexpected non-numeric values in our calculations or inputs.