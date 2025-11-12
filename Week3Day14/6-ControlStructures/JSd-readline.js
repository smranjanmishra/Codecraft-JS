// Bank account balance input using Node.js

const readline = require("readline"); // readline module is connected to the .js file

// Create an interface to read input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// Ask user for input 
rl.question("Enter your account balance: ", (balance) => {
    console.log(`Your current balance is ₹${balance}`);
    rl.close(); // Close the interface
});