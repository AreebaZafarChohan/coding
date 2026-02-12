
let laptop : {name : string, model : string, year : number, describe : Function }= {
    name : "HP",
    model : "Specture x360",
    year : 2023,
    describe : function(): void { 
        console.log(`This laptop is a ${laptop.name} ${laptop.model} ${laptop.year}.`);
    }
}

laptop.describe();