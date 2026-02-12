/* Question 84: Replacing Text in a String:
 Write a function that takes a sentence and replaces all instances of the word "JavaScript" with "TypeScript". */

 
 // This function swaps "JavaScript" with "TypeScript" in a sentence
 function replaceString(text: string) {
    return text.replace(/JavaScript/g,"TypeScript");
    // Uses a regular expression with the 'g' flag for a global replacement
 }

 console.log(replaceString("I'm learning JavaScript and I love JavaScript"));