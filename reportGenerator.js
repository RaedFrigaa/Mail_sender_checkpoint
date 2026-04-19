// Task 2: Create and Use a Local Module
// This module exports a function to generate a formatted report

function generateReport(name, scores) {
  // Calculate the average score
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;

  // Determine pass/fail status (pass if average >= 10)
  const status = average >= 10 ? "PASS" : "FAIL";

  // Create a formatted report
  const report = `
==============================
Student Report
==============================
Name: ${name}
Scores: ${scores.join(", ")}
Average Score: ${average.toFixed(2)}
Status: ${status}
==============================
  `;

  return report;
}

// Export the function
module.exports = generateReport;
