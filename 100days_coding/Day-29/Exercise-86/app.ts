/* Question 86: Checking for Text Presence:
 Create a function that checks if the word "JavaScript" is present in a given string.
  It should return true if found, otherwise false. */

// This function checks if a sentence has "JavaScript" in it
function hasJavaScript(text: string): boolean {
    return text.includes("JavaScript");  // Checks for "JavaScript" and returns true or false
}

console.log(hasJavaScript("I love JavaScript"));
console.log(hasJavaScript("I love TypeScript"));

// It simply says true if "JavaScript" is there, or false if it's not.



