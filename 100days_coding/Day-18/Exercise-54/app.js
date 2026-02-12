// A way to make a flexible list
function createObjectWithDynamicKey(key, value) {
    var dynamicObject = {};
    // Setting up a section in the list with a changeable name
    dynamicObject[key] = value;
    return dynamicObject;
}
// Using the flexible list setup for a user's preference
var userPreference = createObjectWithDynamicKey("Sandle", "Black");
var userPreference2 = createObjectWithDynamicKey("Dress", "Black");
console.log(userPreference);
console.log(userPreference2);
