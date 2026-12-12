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

const renderTasks = () => {
  todoList.textContent = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.textContent = task.text;
    li.classList.toggle("completed", task.done);

    const deleteBtn = document.createElement("button");
    const completeBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    completeBtn.textContent = "Complete";
    deleteBtn.dataset.index = index;
    completeBtn.dataset.index = index;

    deleteBtn.dataset.action = "delete";
    completeBtn.dataset.action = "complete";

    li.appendChild(deleteBtn);
    li.appendChild(completeBtn);

    todoList.appendChild(li);
  });
};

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
addTaskBtn.addEventListener("click", () => {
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
    renderTasks();
  }
  console.log(tasks);
});

//deleting a task
todoList.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  console.log(action);
  if (action === "delete") {
    console.log("The delete button is clicked");
    const index = Number(event.target.dataset.index);
    tasks.splice(index, 1);
    renderTasks();
  } else if (action === "complete") {
    console.log("completed clicked");
    const index = Number(event.target.dataset.index);
    const task = tasks[index];
    task.done = !task.done;
    renderTasks();
    console.log(tasks);
  }
});
