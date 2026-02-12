/* Question 89: Converting Strings to Numbers:
 Create a function that takes a string representing a number (like "123")
  and converts it into an actual number type. */

// This function changes a string into a number
function convertStringToNumber(str: string): number { 
    return parseFloat(str);  // Converts string into a number
}

console.log(convertStringToNumber("123"));
console.log(convertStringToNumber("12.4"));
