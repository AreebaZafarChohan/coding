// This function sees if both inputs are true

function checkBothTrue(val1: boolean, val2: boolean): boolean {

    // Only says true if both values are true
    return val1 && val2;

}

console.log(checkBothTrue(true,false));  // Output false
console.log(checkBothTrue(true,true));  // Output: true
// It checks two things, but since one is false, the answer is false.