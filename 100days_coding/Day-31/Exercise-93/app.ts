// Question 93: Find the index of "Banana" in an array of fruits and replace it with "Mango".

// This function finds "Banana" in the fruits array and replaces it with "Mango"
function replaceBananaWithMango(fruits: string[]): void {
    let index = fruits.indexOf("Banana");       // Finds the index of "Banana"
    if (index !== -1) fruits[index] = "Mango"  // Replaces "Banana" with "Mango" if found
}

const fruits: string[] = ["Apple", "Grapes", "Orange", "Banana", "Watermelon"];

console.log(fruits);    // Before
replaceBananaWithMango(fruits);
console.log(fruits);    // After