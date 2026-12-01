// Find the page elements used by the program.
const nameInput = document.getElementById("expenseName");
const amountInput = document.getElementById("expenseAmount");
const addButton = document.getElementById("addButton");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

// Keep a running total of all expenses.
let totalAmount = 0;

// Add an expense when the button is clicked.
addButton.addEventListener("click", function () {
  const expenseName = nameInput.value.trim();
  const expenseAmount = Number(amountInput.value);

  // Check that the name and amount are valid.
  if (expenseName === "" || expenseAmount <= 0) {
    alert("Enter an expense name and an amount greater than zero.");
    return;
  }

  // Show the expense in the list.
  const expenseItem = document.createElement("li");
  expenseItem.textContent = `${expenseName}: $${expenseAmount.toFixed(2)}`;
  expenseList.appendChild(expenseItem);

  // Add this amount to the total and update the page.
  totalAmount = totalAmount + expenseAmount;
  totalDisplay.textContent = totalAmount.toFixed(2);

  // Clear the inputs for the next expense.
  nameInput.value = "";
  amountInput.value = "";
});
