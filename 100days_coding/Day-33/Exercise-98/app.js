// Question 98: Create a JavaScript snippet that calculates and logs how many days are left until New Year.
// Calculates how many days are left until New Year's Day
function daysUntilNewYear() {
    var today = new Date();
    var nextYear = new Date(today.getFullYear() + 1, 0, 1); // January 1st of next year
    var difference = nextYear.getTime() - today.getTime(); // Difference in milliseconds
    var days = Math.ceil(difference / (1000 * 60 * 60 * 24)); // Convert in days
    return days;
}
console.log(daysUntilNewYear() + " days left until new year.");
// Tells us how many days there are until the next New Year's Day.
