// This program makes a function that adds a specific number
function makeAdder(valueToAdd) {
    // This is the magic box. It takes a number and adds your special number to it
    return function (number) {
        return number + valueToAdd;
    };
}
// Making a magic box that adds 7
var addSeven = makeAdder(7);
console.log(addSeven(15));
// We made a function (magic box) that adds 7 to any number.
