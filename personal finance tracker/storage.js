const STORAGE_KEY = 'transactions';

function saveTransactions(transactions) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function updateBalance() {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  balanceAmount.textContent = `$${total.toFixed(2)}`;
}


function getTransactions() {
    const transactions = localStorage.getItem(STORAGE_KEY);
    return transactions ? JSON.parse(transactions) : [];
}

function clearTransactions() {
    localStorage.removeItem(STORAGE_KEY);
}