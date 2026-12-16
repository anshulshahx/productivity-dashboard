// ====================
// SELECTORS
// ====================

// DOM selectors
const cardButtons = document.querySelectorAll("[data-feature]");
const featureViews = document.querySelectorAll(".feature-view");
const dashboardHome = document.querySelector("#dashboard-home");
const backButtons = document.querySelectorAll(".back-button");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const addTaskBtn = document.querySelector("#add-task-btn");
const todoMessage = document.querySelector("#todo-message");

// ====================
// STATE
// ====================

// tasks array
const tasks = [];

// ====================
// HELPERS
// ====================

// hideAllFeatureViews()
const hideAllFeatureViews = () => {
  featureViews.forEach((elem) => {
    elem.hidden = true;
  });
};

// addTask()
const addTask = () => {
  const trimmedValue = todoInput.value.trim();

  if (trimmedValue === "") {
    console.warn("enter the task");
    todoMessage.textContent = "Please enter the Task";
  } else {
    todoMessage.textContent = "";

    const task = {
      text: trimmedValue,
      done: false,
      important: false,
    };

    tasks.push(task);

    todoInput.value = "";

    saveTasks();
    renderTasks();
  }
};

// createTaskButton()
const createTaskButton = (label, action, index) => {
  const button = document.createElement("button");

  button.textContent = label;
  button.dataset.action = action;
  button.dataset.index = index;

  return button;
};

// renderTasks()
const renderTasks = () => {
  todoList.textContent = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.textContent = task.text;
    li.classList.toggle("completed", task.done);
    li.classList.toggle("important", task.important);

    const deleteBtn = createTaskButton("Delete", "delete", index);
    const completeBtn = createTaskButton("Complete", "complete", index);
    const importantBtn = createTaskButton("Important", "important", index);

    li.appendChild(deleteBtn);
    li.appendChild(completeBtn);
    li.appendChild(importantBtn);

    todoList.appendChild(li);
  });
};

// saveTasks()
const saveTasks = () => {
  const tasksText = JSON.stringify(tasks);
  localStorage.setItem("tasks", tasksText);
};

// ====================
// STARTUP
// ====================

// Load saved tasks
const storedTasks = localStorage.getItem("tasks");

if (storedTasks !== null) {
  try {
    const parsedTasks = JSON.parse(storedTasks);

    parsedTasks.forEach((task) => {
      tasks.push(task);
    });
  } catch (error) {
    console.warn("Could not load saved tasks:", error);
  }
}
// Initial render
renderTasks();

// ====================
// LISTENERS
// ====================

// Navigation listeners
cardButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const sectionId = button.dataset.feature + "-section";
    const section = document.getElementById(sectionId);

    if (section !== null) {
      hideAllFeatureViews();
      dashboardHome.hidden = true;
      section.hidden = false;
    } else {
      console.warn("Feature section not found", sectionId);
    }
  });
});

backButtons.forEach((back) => {
  back.addEventListener("click", () => {
    hideAllFeatureViews();
    dashboardHome.hidden = false;
  });
});

// Add task button listener
addTaskBtn.addEventListener("click", addTask);
// Enter key listener
todoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// Todo list delegated listener
todoList.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  if (action !== "delete" && action !== "complete" && action !== "important") {
    return;
  }

  const index = Number(event.target.dataset.index);

  if (action === "delete") {
    console.log("The delete button is clicked");
    tasks.splice(index, 1);
  } else if (action === "complete") {
    console.log("completed clicked");
    const task = tasks[index];
    task.done = !task.done;
    console.log(tasks);
  } else if (action === "important") {
    console.log("important clicked");
    const task = tasks[index];
    task.important = !task.important;
  }
  saveTasks();
  renderTasks();
});
