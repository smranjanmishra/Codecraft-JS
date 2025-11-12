// Class to represent a bank account
class BankAccount {
    constructor(owner, balance=0) {
        this.owner = owner;
        this.balance = balance;
    }

    // Arrow function for deposit
    deposit = (amount) => {
        this.balance += amount;
        console.log(`${this.owner} deposited ₹${amount}. New Balance: ₹${this.balance}`);
    };

    withdraw = (amount) => {
        if (amount > this.balance) {
            console.log("Insufficient funds!");
            return;
        } 
        this.balance -= amount;
        console.log(`${this.owner} withdrew ₹${amount}. New Balance: ₹${this.balance}`);
    };
};

// Using template literals & destructing
const customer = new BankAccount("Nesha Sharma", 10000);
const customer2 = new BankAccount("Muskaan", 5000);
customer.deposit(2000);
customer.withdraw(5000);
customer2.deposit(3000);
customer2.withdraw(4000);

const {owner: owner1 ,balance: balance1} = customer;
const {owner: owner2 ,balance: balance2} = customer2;
console.log(`Account Summary → Owner: ${owner1}, Balance: ₹${balance1}`);
console.log(`Account Summary → Owner: ${owner2}, Balance: ₹${balance2}`);