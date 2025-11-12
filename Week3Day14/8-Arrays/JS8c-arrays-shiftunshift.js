let transactions = [3000, -1000, 2000];

// Customer realized an early deposit was missed
transactions.unshift(5000); // Add at beginning

console.log("Transactions after correction: ", transactions);

// Remove the oldest transaction if data cleanup required
transactions.shift();
console.log("After removing first transaction: ", transactions);