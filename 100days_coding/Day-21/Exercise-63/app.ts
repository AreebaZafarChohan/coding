// Creating a custom type (type alias) for shapes that could be circles or rectangles

type Shape = {
    kind: "Circle" | "Rectangle";
    radius?: number; // Only for cicle
    width?: number;  // Only for rectangle
    height?: number;  // Only for rectangle
};


// Describing a circle using our Shape type
let circle: Shape = {
    kind: "Circle",
    radius: 4.32
};

// Describing a rectangle using our Shape type

let rectangle: Shape = {
    kind: "Rectangle",
    width: 7,
    height: 15
};

console.log(circle); // Here's the circle
console.log(rectangle);  // Here's the rectangle
// We made a flexible program that can describe different shapes in detail.