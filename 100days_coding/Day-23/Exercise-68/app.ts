// This function multiplies two decimal numbers
function multiplyDecimal(num1: number, num2: number): number {

    // Multiplies the numbers and rounds the result to two decimal places
    return Math.round(num1 * num2 * 100) / 100;
}

console.log(multiplyDecimal(0.77,0.15));
// After multiplying, we round to make the result easier to read.