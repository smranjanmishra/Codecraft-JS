const bankBranch = {
    branchName: "HDFC Mumbai Central",
    manager: "Rajesh Mehta",
    customers: [
        { id:1, name: "Ravi Kumar", balance: 45000},
        { id:2, name: "Neha Patel", balance: 120000},
        { id:3, name: "Kiran Gupta", balance: 76000},
    ],

    findustomer(name) {
        const customer = this.customers.find((c) => c.name === name);
        return customer ? customer : "Customer not found";
    },
};

// Usage
console.log(bankBranch.findustomer("Neha Patel"));
console.log(bankBranch.findustomer("Rahul"));