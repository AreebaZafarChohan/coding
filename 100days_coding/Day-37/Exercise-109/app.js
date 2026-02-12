// Question 109: Write an if statement that logs "Good Morning" if the current time is before 12 PM.
// This function print good morning if time is before 12 pm else print hello friend.
function logsGoodMorningBefore12pm() {
    // Get current time
    var currentTime = new Date();
    var currentHour = currentTime.getHours();
    // Check if current time is before 12 pm 
    if (currentHour < 12) {
        console.log("Good Morning!");
    }
    else {
        console.log("Hello Friend!");
    }
}
logsGoodMorningBefore12pm();
