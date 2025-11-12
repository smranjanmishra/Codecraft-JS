const customer = {
    name: "Ashlesha",
    accountNumber: "SB12345",
    balance: 1000,
    deposit(amount) {
        this.balance += amount;
        console.log(`Deposited ₹${amount}. New Balance: ₹${this.balance}`);
    },
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log(`Withdrawn ₹${amount}. Remaining Balance: ₹${this.balance}`);
        } else {
            console.log("Insufficient funds!");
        }
    },
};