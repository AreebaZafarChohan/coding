// Making a list (enum) for different types of vehicles
var VehicleType;
(function (VehicleType) {
    VehicleType[VehicleType["Car"] = 0] = "Car";
    VehicleType[VehicleType["Bus"] = 1] = "Bus";
    VehicleType[VehicleType["Motocycle"] = 2] = "Motocycle";
    VehicleType[VehicleType["Train"] = 3] = "Train";
})(VehicleType || (VehicleType = {}));
console.log(VehicleType.Car); // It shows 0 because enums start counting from 0
console.log(VehicleType.Motocycle); // It shows 2 because enums start counting from 0
// Here, we're just checking what number the Car category got in our list.
