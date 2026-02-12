/* Question 83: Converting to Upper and Lower Case:
 Create a function that takes a string, converts it to uppercase, then to lowercase, and logs both. */
// This function changes a string to uppercase and then to lowercase
function stringConversion(text) {
    var strUpperCase = text.toUpperCase(); // Convert text into upper case
    var strLowerCase = text.toLowerCase(); // Convert text into lower case
    // Print text into upper and lower case
    console.log("Uppercase: ".concat(strUpperCase, " , Lowercase: ").concat(strLowerCase));
}
stringConversion("aReeBa");
stringConversion("sARa");
