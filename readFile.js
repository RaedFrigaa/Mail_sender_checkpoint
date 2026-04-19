// Task 1: Use a Built-in Module (fs)
// This script reads the contents of message.txt using the fs module

const fs = require("fs");

// Read the file synchronously
const fileContent = fs.readFileSync("message.txt", "utf8");

// Print the file content to the console
console.log("File Content:");
console.log(fileContent);
