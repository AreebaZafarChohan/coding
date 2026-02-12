// Question 110: Create a function that assigns a grade (A, B, C, D, F) based on a student's score.
// This function takes student's score and returns it's grade according to score
function assignGrades(score) {
    if (score < 100 && score > 80) {
        console.log("Your grade is 'A+' ");
    }
    else if (score < 80 && score > 70) {
        console.log("Your grade is 'A' ");
    }
    else if (score < 70 && score > 60) {
        console.log("Your grade is 'B' ");
    }
    else if (score < 60 && score > 50) {
        console.log("Your grade is 'c' ");
    }
    else if (score < 50 && score > 40) {
        console.log("Your grade is 'D' ");
    }
    else if (score < 40 && score > 33) {
        console.log("Your grade is 'A' ");
    }
    else {
        console.log("Your grade is 'F' and you are fail ");
    }
}
assignGrades(45);
assignGrades(73);
assignGrades(84);
assignGrades(25);
