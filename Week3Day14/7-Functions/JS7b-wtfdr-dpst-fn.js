function deposit(balance, amount) {
    return balance + amount;
}
function withdraw(balance, amount) {
    if (amount > balance) {
        console.log("Insufficient funds!");
        return balance;
    }
    return balance-amount;
}
let balance = 5000;
console.log("Final Balance:", balance); //5000
balance = deposit(balance, 2000);
console.log("Final Balance:", balance); //7000
balance = withdraw(balance, 3000);
console.log("Final Balance:", balance); //4000