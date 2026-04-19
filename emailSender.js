// Task 3: Use a Third-Party Module (nodemailer)
// This script sends an email using nodemailer with Gmail SMTP

const nodemailer = require("nodemailer");

// Create a transporter using Gmail SMTP
// NOTE: For Gmail, you need to use an App Password (not your regular password)
// Follow this guide: https://support.google.com/accounts/answer/185833
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "chawkimahmoudi52@gmail.com", // Replace with your Gmail address
    pass: "chawki2026", // Replace with your Gmail App Password
  },
});

// Define mail options
const mailOptions = {
  from: "your-email@gmail.com", // Replace with your Gmail address
  to: "recipient@example.com", // Replace with recipient's email
  subject: "Node.js Nodemailer Test",
  text: "Hello! This is a test email sent using Node.js and Nodemailer.",
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("Error sending email:", error);
  } else {
    console.log("Email sent successfully!");
    console.log("Response:", info.response);
  }
});
