/* Question 81: Iterating Over Object Properties: Write a function that takes an object as an argument
 and logs all of its properties and values. */


// This function shows every detail about an object
function logObjectProperties(obj: {[key : string]: any}): void {
    // Loops through each property in the object
    for (let property in obj) {   
        console.log(`${property}: ${obj[property]}`);
    }
}

logObjectProperties({name: "Areeba", nickName: "Sara", age: 19, hobbies: "Reading novels", isMarried: false});