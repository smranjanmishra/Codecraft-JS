function fetchLoanStatus(customerID) {
    return new Promise((resolve, reject) => {
        console.log("Fetching loan status from server...");
        setTimeout(() => {
            const isApproved = true;
            if (isApproved) {
                resolve("Loan approved");
            } else {
                reject("Loan rejected");
            }
        }, 2000);
    });
}

// Usage
fetchLoanStatus(101)
.then((message) => console.log(message))
.catch((error) => console.error(error));