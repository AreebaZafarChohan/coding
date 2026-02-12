// Question 108: Compare two strings to check if they are identical, ignoring case sensitivity.

// This function take 2 strings, compares them and returns true if strings are identical.
function compareTwoStrings(str1: string, str2: string): boolean {
    // Convert strings into lowercase and then compare
return str1.toLowerCase() === str2.toLocaleLowerCase(); 
}

console.log(compareTwoStrings("arEeBa","ArEEbA"));
console.log(compareTwoStrings("SaRA", "ZaFAr"));