// DOM Elements
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");
const form = document.getElementById("form");
const textEl = document.getElementById("text");
const amountEl = document.getElementById("amount");
const categoryEl = document.getElementById("category");
const dateEl = document.getElementById("date");

// Get transactions from LocalStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Add transaction
function addTransaction(e) {
    e.preventDefault();

    if (
        textEl.value.trim() === "" ||
        amountEl.value.trim() === "" ||
        categoryEl.value === "" ||
        dateEl.value === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        id: generateID(),
        text: textEl.value,
        amount: +amountEl.value,
        category: categoryEl.value,
        date: dateEl.value
    };

    transactions.push(transaction);

    addTransactionToDOM(transaction);
    updateValues();
    updateLocalStorage();

    // Clear inputs
    textEl.value = "";
    amountEl.value = "";
    categoryEl.value = "";
    dateEl.value = "";
}

// Generate random ID
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Add transaction to DOM
function addTransactionToDOM(transaction) {
    const sign = transaction.amount < 0 ? "-" : "+";

    const item = document.createElement("li");
    item.classList.add(transaction.amount < 0 ? "minus" : "plus");

    item.innerHTML = `
        <div>
            <strong>${transaction.text}</strong>
            <span class="category">${transaction.category}</span>
            <div class="date">${transaction.date}</div>
        </div>
        <div>
            ${sign}₹${Math.abs(transaction.amount)}
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">×</button>
        </div>
    `;

    listEl.appendChild(item);
}

// Update balance, income & expense
function updateValues() {
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);
    const expense = (
        amounts
            .filter(item => item < 0)
            .reduce((acc, item) => acc + item, 0) * -1
    ).toFixed(2);

    balanceEl.innerText = `₹${total}`;
    incomeEl.innerText = `₹${income}`;
    expenseEl.innerText = `₹${expense}`;
}

// Remove transaction
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);

    updateLocalStorage();
    init();
}

// Update LocalStorage
function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Initialize app
function init() {
    listEl.innerHTML = "";
    transactions.forEach(addTransactionToDOM);
    updateValues();
}

// Event Listener
form.addEventListener("submit", addTransaction);

// Start app
init();
