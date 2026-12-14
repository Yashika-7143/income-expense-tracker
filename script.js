
const transactionForm = document.getElementById("transaction-form");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transaction-list");

let transactions = [];


// Display Transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach(function(transaction) {

        const item = document.createElement("div");

item.innerHTML = `
    <h3>${transaction.description}</h3>
    <p>Amount: ₹${transaction.amount}</p>
    <p>Type: ${transaction.type}</p>
    <p>Category: ${transaction.category}</p>
    <p>Date: ${transaction.date}</p>
    <button onclick="deleteTransaction(${transaction.id})">Delete</button>
`;
        transactionList.appendChild(item);

    });

}


// Update Summary
function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        }
        else {
            totalExpense += transaction.amount;
        }

    });

    let balance = totalIncome - totalExpense;

    document.getElementById("total-income").innerText = "₹" + totalIncome;

    document.getElementById("total-expense").innerText = "₹" + totalExpense;

    document.getElementById("balance").innerText = "₹" + balance;

}

// Delete Transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {

        return transaction.id !== id;

    });

    displayTransactions();

    updateSummary();

}
// Add Transaction
transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newTransaction = {

        id: Date.now(),
        description: description.value,
        amount: Number(amount.value),
        type: type.value,
        category: category.value,
        date: date.value

    };

    transactions.push(newTransaction);

    console.log(transactions);

    displayTransactions();

    updateSummary();

    transactionForm.reset();

});
