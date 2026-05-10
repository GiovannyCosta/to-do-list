const button = document.querySelector("#add");
const taskInput = document.querySelector("#task");
const priorityInput = document.querySelector("#priority");
const taskUl = document.querySelector("#taskList");
const taskCounter = document.querySelector("#taskCounter");
const emptyMessage = document.querySelector("#emptyMessage");
const tabButtons = document.querySelectorAll(".tab-button");
const panels = {
  add: document.querySelector("#addPanel"),
  tasks: document.querySelector("#tasksPanel"),
};

const priorityNames = {
  normal: "Normal",
  importante: "Importante",
  urgente: "Urgente",
};

let listTask = [];

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function changeTab(tabName) {
  tabButtons.forEach((tabButton) => {
    tabButton.classList.toggle("active", tabButton.dataset.tab === tabName);
  });

  Object.keys(panels).forEach((panelName) => {
    panels[panelName].classList.toggle("active", panelName === tabName);
  });
}

function showTask() {
  listTask.push({
    task: taskInput.value.trim(),
    priority: priorityInput.value,
    completed: false,
  });

  addTask();
}

function addTask() {
  let newLi = "";

  listTask.forEach((item, index) => {
    const priorityClass = item.priority === "importante" ? "important" : item.priority;

    newLi += `
      <li class="task ${priorityClass} ${item.completed ? "done" : ""}">
        <button class="icon-button" type="button" onclick="finishTask(${index})" aria-label="Concluir tarefa">
          <img src="img/checked.png" alt="">
        </button>
        <div class="task-content">
          <p class="task-title">${escapeHtml(item.task)}</p>
          <span class="priority-label">${priorityNames[item.priority]}</span>
        </div>
        <button class="icon-button" type="button" onclick="delTask(${index})" aria-label="Deletar tarefa">
          <img src="img/trash.png" alt="">
        </button>
      </li>
    `;
  });

  taskUl.innerHTML = newLi;
  emptyMessage.classList.toggle("active", listTask.length === 0);
  taskCounter.textContent = `${listTask.length} ${listTask.length === 1 ? "task" : "tasks"}`;
}

function finishTask(index) {
  listTask[index].completed = !listTask[index].completed;
  addTask();
}

function delTask(index) {
  listTask.splice(index, 1);
  addTask();
}

button.addEventListener("click", () => {
  if (taskInput.value.trim() === "") {
    taskInput.focus();
    return;
  }

  showTask();
  taskInput.value = "";
  taskInput.placeholder = "task added";
  changeTab("tasks");

  setTimeout(() => {
    taskInput.placeholder = "Add a new task...";
  }, 2000);
});

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    button.click();
  }
});

tabButtons.forEach((tabButton) => {
  tabButton.addEventListener("click", () => {
    changeTab(tabButton.dataset.tab);
  });
});

addTask();
