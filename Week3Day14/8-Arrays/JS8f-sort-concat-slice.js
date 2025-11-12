// sort customers data
let customers = [
    {name: "Rudhvik", balance: 12000},
    {name: "Nesha", balance: 25000},
    {name:"Prakhyath", balance: 28000},
];

customers.sort((customer1, customer2) => customer2.balance - customer1.balance);

console.log("Customers sorted by balance.");
console.table(customers);

// concat, slice
let janTransactions = [5000, -1000, 2000];
let febTransactions = [3000, -500, -1000];

// Combine transactions of both months
let allTransactions = janTransactions.concat(febTransactions);
console.log("All transactions: ", allTransactions);

// Extract last 3 transactions
let recent = allTransactions.slice(-3);
console.log("Recent transactions: ", recent);c