let transactions = [5000, -2000, 3000]; // + deposit, - withdrawal

// Add new deposit
transactions.push(4000);
console.log("After new deposit:", transactions);

// Undo last transaction (mistaken early)
transactions.pop();
console.log("After undoing last transaction:", transactions);