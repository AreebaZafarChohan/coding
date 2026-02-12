// A list of grades
var grades = [59, 77, 92, 84.4, 73, 84, 97, 63, 49, 53];
// Calculates the average grade
var averageGrade = grades.reduce(function (total, grade) { return total + grade; }, 0) / grades.length;
// First, we add up all the grades. Then, we divide by how many grades there are to get the average.
console.log(averageGrade);
