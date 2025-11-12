// Single line arrow function
const calculateInterest = (balance,rate) => (balance*rate)/100;
console.log(`Single line function - Interest Earned: ₹${calculateInterest(10000, 5)}`);
// No parameters line arrow function
const welcomeMessage = () =>
    console.log("Welcome to ABC Bank! - No Paramenters");
welcomeMessage();
// Two parameters arrow function
const deposit = (balance, amount) => {
    let newBalance = balance + amount;
    console.log(`Two Parameters arrow function \nDeposited ₹${amount}. Updated Balance: ₹${newBalance}`);
    return newBalance;
} 

let balance = 5000;
balance = deposit(balance, 1500);

// Multiple Parameters arrow function

const transferFunds = (fromAcc, toAcc, amount) => {
    console.log(`Multiple parameters arrow function \nTransferred ₹${amount} from ${fromAcc} tp ${toAcc}`);
};
transferFunds("ACC123", "ACC987", 2500);

// Arrow functions with "this" difference
// Normal Function
const account = {
    balance: 1000, showBalance: function() {
        console.log(`With this \nBalance (Normal Function): ₹${this.balance}`);
    },
};
account.showBalance(); // Works

// Arrow Function (Not recommended for methods)
const account2 = {
    balance: 10000, showBalance: () => {
        console.log(`"this" refers to out of scope \nBalance (Arrow Function): ₹${this.balance}`); // undefined
    }, // using this.balance is a good programming paradigm
};
account2.showBalance();