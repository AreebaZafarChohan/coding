/* Question 80: Updating Object Properties: Add a property named color to the existing car object,
 and then update the year property to 2021. Show how to perform these operations. */


// Starting with our car object 

interface Car {
    make: string;
    model: string;
    year: number;
    color?: string;
}

let car: Car = {
    make : "Honda",
    model: "Civic",
    year: 2018
};

// Add color property 
car.color = "Black";

// Update the year prpetry 
car["year"] = 2021;

console.log(car);
