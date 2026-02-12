// Question 92: Write a function to remove the last element from an array and return the removed element. 


// This function removes the last element from an array and returns it
// We use generics in this fucntion because generics returns that type which he get from user data

function removeLastElement<T>(array: T[]): T | undefined {
    return array.pop(); // Pop method removes the last element of an array
}

let veggies: string[] = ["Potato", "Tomato", "Onion", "Ladyfinger"];
console.log(removeLastElement(veggies));
console.log(veggies);