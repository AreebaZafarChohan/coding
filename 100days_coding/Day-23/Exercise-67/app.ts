// This function adds a number and a string that represents a number
function addNumberAndString(number: number, numberString: string): number {

     // Converts the string to a number and adds it to the first number
     return number + Number(numberString);
}

console.log(addNumberAndString(7, "15")); // Output: 22
// The string "15" is turned into the number 15, and then added to 7.