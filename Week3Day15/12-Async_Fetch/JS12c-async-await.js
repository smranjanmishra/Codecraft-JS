function getTransactionHistory(accountNumber) {
    return new Promise((resolve) => {
        console.log("Retrieving transactions...");
        setTimeout(() => {
            resolve(["Deposit ₹5000", "Withdraw ₹2000", "Transfer ₹1500"]);
        }, 2000);
    });
}

async function showTransactions() {
    console.log("Please wait, fetching your data...");
    const transactions = await getTransactionHistory("SB1009");
    console.log("Transaction History:");
    transactions.forEach((txn) => console.log(txn));
}

showTransactions();