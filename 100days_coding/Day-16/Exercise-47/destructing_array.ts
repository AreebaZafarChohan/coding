let laptops : {name : string, model : string, year : number}[] = [
    {
        name : "Dell XPS 13",
        model : "9310",
        year : 2021,
    },
    {
        name : "Lenovo ThinkPad X1 Carbon",
        model : "9th Gen",
        year : 2021,
    },
    {
        name : "Apple MacBook Pro",
        model : "M1",
        year : 2020,
    },
]

// make a destructing array 

let [laptop1 , laptop2] = laptops;
console.log(laptop1);
console.log(laptop2);
