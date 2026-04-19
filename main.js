// Task 2: Use the Local Module
// This script imports the reportGenerator module and uses it

const generateReport = require("./reportGenerator");

// Call the function with example data
const studentName = "John Doe";
const studentScores = [15, 12, 18, 14, 16];

// Generate the report
const report = generateReport(studentName, studentScores);

// Print the report to the terminal
console.log(report);

// Example 2: Another student with failing grades
const student2Name = "Jane Smith";
const student2Scores = [8, 9, 7, 6, 8];

const report2 = generateReport(student2Name, student2Scores);
console.log(report2);
