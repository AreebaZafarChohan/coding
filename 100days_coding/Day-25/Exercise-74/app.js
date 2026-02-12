// This function swaps the values of two variables
function swapVariables() {
    var a = 15;
    var b = 7;
    console.log("Before Swap: a = ".concat(a, ", b = ").concat(b, " "));
    var temporary = a;
    a = b;
    b = temporary;
    console.log("After Swap: a = ".concat(a, ", b = ").concat(b, " "));
}
swapVariables();
