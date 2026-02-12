// This profile sets itself up and can share info about the user
var userProfile = function () {
    var name = "Areeba";
    var age = 19;
    // This part shares the user's details
    return {
        displayName: function () {
            console.log("My name is ".concat(name, " and age is ").concat(age, "."));
        }
    };
}();
userProfile.displayName();
