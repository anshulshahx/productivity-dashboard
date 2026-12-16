const cardButtons = document.querySelectorAll("[data-feature]");
const featureViews = document.querySelectorAll(".feature-view");
const dashboardHome = document.querySelector("#dashboard-home");
const backButtons = document.querySelectorAll(".back-button");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const addTaskBtn = document.querySelector("#add-task-btn");
const todoMessage = document.querySelector("#todo-message");

const tasks = [];

const hideAllFeatureViews = () => {
  featureViews.forEach((elem) => {
    elem.hidden = true;
  });
};

const addTask = () => {
  console.log("Task : ", todoInput.value);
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
    console.log("Task is : ", task);
    tasks.push(task);
    console.log("Tasks is : ", tasks);
    todoInput.value = "";

    saveTasks();
    renderTasks();
  }
};

const renderTasks = () => {
  todoList.textContent = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.textContent = task.text;
    li.classList.toggle("completed", task.done);
    li.classList.toggle("important", task.important);

    const deleteBtn = document.createElement("button");
    const completeBtn = document.createElement("button");
    const importantBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    completeBtn.textContent = "Complete";
    importantBtn.textContent = "Important";
    deleteBtn.dataset.index = index;
    completeBtn.dataset.index = index;
    importantBtn.dataset.index = index;

    deleteBtn.dataset.action = "delete";
    completeBtn.dataset.action = "complete";
    importantBtn.dataset.action = "important";

    li.appendChild(deleteBtn);
    li.appendChild(completeBtn);
    li.appendChild(importantBtn);

    todoList.appendChild(li);
  });
};

//save
const saveTasks = () => {
  const tasksText = JSON.stringify(tasks);
  localStorage.setItem("tasks", tasksText);
};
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

renderTasks();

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

//add a task

addTaskBtn.addEventListener("click", addTask);

todoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

//functioning and selection inside the todo list (event delegation)
todoList.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  if (action !== "delete" && action !== "complete" && action !== "important") {
    return;
  }

  // console.log(action);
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
