// A mixed bag of items
let mixedArray = [15, 7, "Areeba", "Nabeel", true, "Ahsan", false, 23, "Fatima"];

// Picks out only the words
let stringArray = mixedArray.filter(names => typeof names === "string"); 
// filter method filters the list and pick those elements which type is string 

console.log(stringArray);