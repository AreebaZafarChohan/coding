let setOfPrices1 : number[] = [15000, 20000, 35000];
let setOfPrices2 : number[] = [18000, 17000, 32000];

let combinedPrices = [...setOfPrices1, ...setOfPrices2].sort((a,b) => a-b );
console.log(combinedPrices);