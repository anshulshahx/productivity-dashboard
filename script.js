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
  console.log("Tasks array:", tasks);
  console.log("Number of tasks:", tasks.length);
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    // console.log("li is ", li);
    li.textContent = task.text;

    const deleteBtn = document.createElement("button");
    const completeBtn= document.createElement("button")
    deleteBtn.textContent = "Delete";
    completeBtn.textContent = "complete";
    deleteBtn.dataset.index = index;
    completeBtn.dataset.index = index;
    
    deleteBtn.dataset.action = "delete";
    completeBtn.dataset.action = "complete"

    li.appendChild(deleteBtn);
    li.appendChild(completeBtn);
    // console.log(deleteBtn)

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
  // console.log(event);
  if (event.target.tagName === "BUTTON") {
    console.log("The delete button is clicked");
    console.log("its index is", event.target.dataset.index);
    console.log("its index is", event.target.dataset.action);
    const index = Number(event.target.dataset.index);
    // console.log(typeof index);
    tasks.splice(index, 1);
    renderTasks();
  } else {
    console.log("Not clicked");
  }
});
