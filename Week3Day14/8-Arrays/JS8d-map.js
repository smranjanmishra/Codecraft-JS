let balances = [10000, 15000, 20000];
console.log("All balances of accounts" + balances);

let updatedBalances = balances.map((balance) => balance*1.05);
console.log("Updated Balances (5% interest):", updatedBalances);