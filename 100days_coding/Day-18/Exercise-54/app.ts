// A way to make a flexible list
function createObjectWithDynamicKey(key: string, value: string) {
    let dynamicObject: any = {};

    // Setting up a section in the list with a changeable name
    dynamicObject[key] = value;
    return dynamicObject;
}

// Using the flexible list setup for a user's preference
let userPreference = createObjectWithDynamicKey("Sandle", "Black");
let userPreference2 = createObjectWithDynamicKey("Dress", "Black");


console.log(userPreference);
console.log(userPreference2);

