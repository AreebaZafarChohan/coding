/* Question 83: Converting to Upper and Lower Case:
 Create a function that takes a string, converts it to uppercase, then to lowercase, and logs both. */

 // This function changes a string to uppercase and then to lowercase
 function stringConversion(text: string): void {
    let strUpperCase = text.toUpperCase();   // Convert text into upper case
    let strLowerCase = text.toLowerCase();   // Convert text into lower case

    // Print text into upper and lower case
    console.log(`Uppercase: ${strUpperCase} , Lowercase: ${strLowerCase}`);

 }

stringConversion("aReeBa");
stringConversion("sARa");