// Question 106: Determine if a given year is a leap year using comparison operators.


// This function determines wether a given year is a leap year or not.
function isLeapYear(year: number): boolean {
    /* Check if the year is divisible by 4 and not divisible by 100 
    unless it's also divisible by 400 */

    return (year % 4 === 0) && (year % 100 == 0 || year % 400 == 0);
}

const year = 2000;
if (isLeapYear(year)) {
    console.log(`${year} is a leap year.`);
} else {
    console.log(`${year} is not a leap year.`);
}