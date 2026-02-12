// Demonstrating block scope
{
    var letBlock = "Visible inside the block";
    var constBlock = "also only visible inside the block";
    console.log(letBlock);
    console.log(constBlock);
}
try {
    //console.log(letBlock); //This will fail
}
catch (_a) {
    console.log("`letBlock` is not accessible outside the block.");
}
try {
    //console.log(constBlock); //This will fail
}
catch (_b) {
    console.log("`constBlock` is not accessible outside the block.");
}
