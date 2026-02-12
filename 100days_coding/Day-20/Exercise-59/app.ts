// This program makes a function that adds a specific number
function makeAdder(valueToAdd: number): (number: number) => number {
    // This is the magic box. It takes a number and adds your special number to it
    return function (number: number): number {
        return number + valueToAdd;
    }
}

// Making a magic box that adds 7
let addSeven = makeAdder(7);
console.log(addSeven(15));
// We made a function (magic box) that adds 7 to any number.
