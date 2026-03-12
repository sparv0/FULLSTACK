let expenses = [];
function addExpense() {
    const description = document.getElementById('description').value;
    const amount = document.getElementById('amount').value;
    const category = document.getElementById('category').value;
    if (description && amount && category) {
        expenses.push({ description, amount, category });
        document.getElementById('expenseList').innerHTML = '';
        expenses.forEach(expense => {
            const li = document.createElement('li');
            li.textContent = `${expense.description} - ${expense.amount} - ${expense.category}`;
            document.getElementById('expenseList').appendChild(li);
        });
    }
}