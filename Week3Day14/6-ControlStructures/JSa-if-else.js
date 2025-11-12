let accountBalance = 200;
let minimumBalance = 1000;

if (accountBalance<minimumBalance) {
    console.log("Alert: Your account balance is below the minimum requirement!");
}
let creditScore = 720;
if (creditScore >= 700) {
    console.log("Loan Approved: You are eligible for a personal loan"); 
} else {
    console.log("Loan Denied: Improve your credit score to apply again.");
}
let transactionType = "withdraw";
if (transactionType == "deposit") {
    console.log("Processing deposit...");
} else if (transactionType == "withdraw") {
    console.log("Processing withdrawal...");
} else if (transactionType == "transfer") {
    console.log("Processing fund transfer...")
} else {
    console.log("Invalid transaction type!")
}