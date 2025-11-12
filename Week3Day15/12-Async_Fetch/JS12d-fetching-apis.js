async function fetchCustomerData() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        console.log("Customer details:" , data);
    } catch(error) {
        console.error("Error fetching data:", error);
    }
}

fetchCustomerData();