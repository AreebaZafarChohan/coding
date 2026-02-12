// Question 106: Determine if a given year is a leap year using comparison operators.
// This function determines wether a given year is a leap year or not.
function isLeapYear(year) {
    /* Check if the year is divisible by 4 and not divisible by 100
    unless it's also divisible by 400 */
    return (year % 4 === 0) && (year % 100 == 0 || year % 400 == 0);
}
var year = 2000;
if (isLeapYear(year)) {
    console.log("".concat(year, " is a leap year."));
}
else {
    console.log("".concat(year, " is not a leap year."));
}
