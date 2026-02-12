// Define a function with rest parameter 
function logHobbies() {
    var hobbies = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        hobbies[_i] = arguments[_i];
    }
    hobbies.forEach(function (hobby) {
        // Print each argument through loop with sentence
        console.log("I love ".concat(hobby));
    });
}
logHobbies("Reading Novels", "Coding", "Singing", "Football");
