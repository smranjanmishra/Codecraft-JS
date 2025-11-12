console.log("Checking account balance.. ");

function getBalance(accountNumber, callback) {
    console.log("Fetching the server...");
    setTimeout(() => {
        const balance = 50000;
        callback(balance);
    }, 2000); // simulates 2 sec server delay
}

getBalance("ACC1001", (balance) => {
    console.log(`Your account balance is ₹${balance}`);
});

console.log("You can continue using the app...");