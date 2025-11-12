function checkAccountStatus(balance) {
    if (balance <= 0) {
        return "Account is inactive or overdrawn."
    }
    return "Account is active.";
}
let acntStatus = checkAccountStatus(0);
console.log(acntStatus);