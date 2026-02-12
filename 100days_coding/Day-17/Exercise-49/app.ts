// Define a function with rest parameter 

function logHobbies(...hobbies: string[]):void {
    hobbies.forEach( hobby => {
        // Print each argument through loop with sentence
        console.log(`I love ${hobby}`);
    });
}

logHobbies("Reading Novels", "Coding", "Singing", "Football");