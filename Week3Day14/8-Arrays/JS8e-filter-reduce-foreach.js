let transactions = [5000, -2000, 7000, -1500, -3000, 9000];

let withdrawals = transactions.filter((transaction) => transaction < 0);
console.log("Withdrawals: ", withdrawals);

let largeDeposits = transactions.filter((transaction) => transaction > 5000);
console.log("Large Deposits: ", largeDeposits);

// reduce 
let allTransactions = [5000, -1500, 2000, -500];

let balance = allTransactions.reduce((acc, curr) => acc + curr, 0); // 0+acc+curr
console.log(`Total Balance: ₹${balance}`);

// forEach
let transactions3 = [5000, -2000, 1500, -500];

transactions3.forEach((transaction, index) => {
    let type = transaction > 0 ? "Deposit" : "Withdrawal";
    console.log(`${index+1}.${type}: ₹${Math.abs(transaction)}`);
});
