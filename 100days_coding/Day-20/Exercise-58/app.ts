// This program calculates the average of all scores given

function averageScore(...scores: number[]): number {
    // Adds all scores together and divides by the number of scores
    let total = scores.reduce((sum, score) => sum + score ,0);
    return total / scores.length;
}
// We add up all the scores, then divide by how many there are.

console.log(averageScore(77,83,93,57,48,73,84,66,90,96));