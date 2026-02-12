// Question 111: Use an if-else-if chain to categorize a person's age group (child, teenager, adult).

// Function that categorizes a person's age group based on their age
function categorizeAge(age: number): void {
    if (age < 13) {
        console.log("You are a child.");
    } else if (age < 19) {
        console.log("You are a teenager.");
    } else {
        console.log("You are an adult.");
    }
}

categorizeAge(19);
categorizeAge(18);
categorizeAge(13);
categorizeAge(12);