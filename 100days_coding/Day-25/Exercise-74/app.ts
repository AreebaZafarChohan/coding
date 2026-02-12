// This function swaps the values of two variables
function swapVariables(): void {
    let a = 15;
    let b = 7;
    console.log(`Before Swap: a = ${a}, b = ${b} `);

    let temporary = a;
    a = b;
    b = temporary;

    console.log(`After Swap: a = ${a}, b = ${b} `)
}

swapVariables();