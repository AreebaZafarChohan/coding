// Creating a blueprint (interface) for student information

interface Student {
    name: string;
    age: number;
    courses: string[];
    rollNum: number;
}

// Filling in the blueprint with an example student
let student: Student = {
    name: "Areeba",
    age: 19,
    courses: ["Math", "Banking", "Accounting"],
    rollNum: 777
};

console.log(student);
// We're using the blueprint to make sure our student has a name, age, list of courses and roll number.