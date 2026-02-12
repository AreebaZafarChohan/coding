// Question 87: Extracting a Substring: Demonstrate how to extract the first 10 characters from a string. 


// This function takes out the first 10 characters from any text
function extractSubstring(text: string): string {
    return text.substring(0,10); // substring method gets characters from start to position 10
}

console.log(extractSubstring("My name is Areeba Zafar"));
console.log(extractSubstring("Supercalifragilisticexpialidocious"));

// It gives us a smaller piece of the original text, just the beginning part.
