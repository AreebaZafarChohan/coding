// Demonstrating block scope
{
    let letBlock = "Visible inside the block";
    const constBlock = "also only visible inside the block";
    console.log(letBlock);
    console.log(constBlock);
 }

 try {
    //console.log(letBlock); //This will fail
 } catch {
    console.log("`letBlock` is not accessible outside the block.");
 }

 try {
    //console.log(constBlock); //This will fail
 } catch {
    console.log("`constBlock` is not accessible outside the block.");
 }
