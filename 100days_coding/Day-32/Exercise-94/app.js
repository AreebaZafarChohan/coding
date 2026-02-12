/* Question 94: Use the .map() method to create a new array that
 contains the length of each word from an array of words. */
// Defines an array with some words
var words = ["Sara", "Zara", "Zoya", "Samiya"];
//Use map method to create a new array to get the length of every word
var lengthOfEveryWord = words.map(function (word) { return word.length; });
console.log(lengthOfEveryWord);
