/* Question 94: Use the .map() method to create a new array that
 contains the length of each word from an array of words. */ 

 // Defines an array with some words
let words: string[] = ["Sara", "Zara", "Zoya", "Samiya"];

//Use map method to create a new array to get the length of every word
let lengthOfEveryWord: number[] = words.map(word => word.length);
console.log(lengthOfEveryWord);
