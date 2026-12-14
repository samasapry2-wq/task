var taskInput = document.querySelector(".add-task input");
var addBtn = document.querySelector(".add-task .plus");
var tasksBox = document.querySelector(".tasks-content");
var tasksCount = document.querySelector(".tasks-count span");
var completedCount = document.querySelector(".tasks-completed span");
var finishAllBtn = document.querySelector(".finish-all");
var deleteAllBtn = document.querySelector(".delete-all");

taskInput.focus();

addBtn.onclick = function () {
  var text = taskInput.value.trim();

  if (text === "") {
    return;
  }

  var emptyMsg = document.querySelector(".no-tasks-message");
  if (emptyMsg) {
    emptyMsg.remove();
  }

  var taskItem = document.createElement("span");
  taskItem.className = "task-box";
  taskItem.textContent = text;

  var deleteBtn = document.createElement("span");
  deleteBtn.className = "delete";
  deleteBtn.textContent = "Delete";

  deleteBtn.onclick = function (event) {
    event.stopPropagation();
    taskItem.remove();
    checkEmpty();
    updateStats();
  };

  taskItem.onclick = function () {
    taskItem.classList.toggle("finished");
    updateStats();
  };

  taskItem.appendChild(deleteBtn);
  tasksBox.appendChild(taskItem);

  taskInput.value = "";
  taskInput.focus();

  updateStats();
};

finishAllBtn.onclick = function () {
  var tasks = document.querySelectorAll(".task-box");
  for (var i = 0; i < tasks.length; i++) {
    tasks[i].classList.add("finished");
  }
  updateStats();
};

deleteAllBtn.onclick = function () {
  var tasks = document.querySelectorAll(".task-box");
  if (tasks.length === 0) {
    return;
  }

  tasksBox.innerHTML = "";
  checkEmpty();
  updateStats();
};

function checkEmpty() {
  var tasks = document.querySelectorAll(".task-box");
  if (tasks.length === 0) {
    var emptyMsg = document.createElement("span");
    emptyMsg.className = "no-tasks-message";
    emptyMsg.textContent = "No Tasks To Show";
    tasksBox.appendChild(emptyMsg);
  }
}

function updateStats() {
  var allTasks = document.querySelectorAll(".task-box");
  var finishedTasks = document.querySelectorAll(".task-box.finished");

  tasksCount.textContent = allTasks.length;
  completedCount.textContent = finishedTasks.length;
}