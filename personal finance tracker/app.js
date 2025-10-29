// Get elements
const descInput = document.getElementById("transaction-description");
const amountInput = document.getElementById("transaction-amount");
const dateInput = document.getElementById("transaction-date");
const addBtn = document.getElementById("add-transaction");
const transactionsList = document.getElementById("transactions");
const balanceAmount = document.getElementById("balance-amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Update balance
function updateBalance() {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  balanceAmount.textContent = `$${total.toFixed(2)}`;
}

// Display transactions
function renderTransactions() {
  transactionsList.innerHTML = "";
  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${t.description} - $${t.amount.toFixed(2)} <br>
      <small>${t.date}</small>
      <button onclick="deleteTransaction(${index})">❌</button>
    `;
    transactionsList.appendChild(li);
  });
  updateBalance();
}

// Add new transaction
addBtn.addEventListener("click", () => {
  const description = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const date = dateInput.value || new Date().toISOString().split("T")[0]; // Default: today

  if (description === "" || isNaN(amount)) {
    alert("Please enter a valid description and amount.");
    return;
  }

  const newTransaction = { description, amount, date };
  transactions.push(newTransaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  descInput.value = "";
  amountInput.value = "";
  dateInput.value = "";

  renderTransactions();
});

// Delete transaction
function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();
}

// Initial render
renderTransactions();
