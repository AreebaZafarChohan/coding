var laptop = {
    name: "HP",
    model: "Specture x360",
    year: 2023,
    describe: function () {
        console.log("This laptop is a ".concat(laptop.name, " ").concat(laptop.model, " ").concat(laptop.year, "."));
    }
};
laptop.describe();
