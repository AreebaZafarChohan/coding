/* Function with default parameter 
This function greets a user by name, or greets an anonymous user if no name is provided */
function greet(name: string = "User"): void {
    console.log(`Hello ${name}! Good Morning...`);
}

// Trying with name or without name 
greet("Sara");
greet();

