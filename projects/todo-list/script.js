// Find the input, button, and list on the page.
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Add the task when the button is clicked.
addButton.addEventListener("click", function () {
  const taskName = taskInput.value.trim();

  // Do not add an empty task.
  if (taskName === "") {
    alert("Please enter a task.");
    return;
  }

  // Make a list item and put the task text inside it.
  const taskItem = document.createElement("li");
  taskItem.textContent = taskName;

  // Add the new item to the page and clear the input.
  taskList.appendChild(taskItem);
  taskInput.value = "";
});
