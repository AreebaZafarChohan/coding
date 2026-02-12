// This profile sets itself up and can share info about the user

let userProfile = function () {
    let name = "Areeba";
    let age = 19;

    // This part shares the user's details
    return {
        displayName : function () {
            console.log(`My name is ${name} and age is ${age}.`);
        }
    };
}();

userProfile.displayName();
