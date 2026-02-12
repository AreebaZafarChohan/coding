/* Question 85: Finding the Position of a Substring:
 Write a function that locates the first occurrence 
 of the word "code" within any given string and returns its position. */



// This function finds where "code" first shows up in a text
function findIndexOfCode(text: string): number{
    return text.indexOf("code"); // This inxeOf method return the index of the code
}

console.log(findIndexOfCode("The code word ingites the program's magic."));
console.log(findIndexOfCode("The TypeScript compiler translates the code into JavaScript."));