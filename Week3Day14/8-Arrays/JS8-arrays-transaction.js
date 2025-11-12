// Calculate total balance
let transactions = [5000, -1200, 3000, -450, 7000];
let totalBalance = 0;
// resembles for each of java
for (let transaction of transactions) { 
    // like for each loop of java
    // as in java for(float transaction : transactions)
    console.log(transaction + "\n");
    totalBalance += transaction;
}
console.log(`Total Account Balance: ₹${totalBalance}`);

// Display all withdrawls
let withdrawls = transactions.filter((transaction) => transaction < 0);
console.log("Withdrawals:", withdrawls);