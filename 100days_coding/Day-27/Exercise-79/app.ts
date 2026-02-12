/* Question 79: Creating and Accessing Object Properties:
Construct an object representing a car with properties for make, model, and year.
Then, show how you can access the model property of the car.*/


// This sets up an object for a car with specific details 

interface Car {
    make: string;
    model: string;
    year: number;
};

let car : Car = {
    make : "Honda",
    model: "Civic",
    year: 2018
};

// Accessing and showing the car's model through dot (.) notation
console.log(car.model);