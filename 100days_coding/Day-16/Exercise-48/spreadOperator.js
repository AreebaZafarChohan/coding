var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var setOfPrices1 = [15000, 20000, 35000];
var setOfPrices2 = [18000, 17000, 32000];
var combinedPrices = __spreadArray(__spreadArray([], setOfPrices1, true), setOfPrices2, true).sort(function (a, b) { return a - b; });
console.log(combinedPrices);
