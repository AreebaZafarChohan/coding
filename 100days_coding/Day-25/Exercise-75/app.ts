// This function uses compound assignment operators for different operations
function useCompoundOperators(): void {
    let y: number = 10;
console.log(`Initial value of y: ${y}`); // Simply console varibale to see it's original value

y += 5;
console.log(`After additon: ${y}`);  // After additon 

y-= 2;
console.log(`After subtraction: ${y}`);  // After subtraction 

y *= 3;
console.log(`After multiplication: ${y}`); // After multiplication 

y /= 4;
console.log(`After division: ${y}`); // After division 
}

useCompoundOperators();


