// let todoLists = [];
// let taskInput = document.getElementById("task");
// let addBtn = document.getElementById("btn-add");
// let errorDiv = document.getElementById("error");
// let tbody = document.getElementById("todo-table-body");
// function addTask() {
//   if (!taskInput.value) {
//     error.innerHTML = "Task is required";
//   } else {
//     error.innerHTML = "";
//     let newTask = {
//       task: taskInput.value,
//       status: "Pending",
//     };
//     todoLists.push(newTask);
//     taskInput.value = "";
//     displayTask(todoLists);
//     console.log(todoLists);
//   }
// }
// function displayTasks(data) {
//   let tr = "";
//   data.forEach((todo) => {
//     tr += `<tr><td>${todo.task}</td><td>${todo.status}</td><td><button>Edit</button><button>Delete</button></td></tr>`;
//   });
//   tbody.innerHTML = tr;
// }
// let todoLists = [];
// let taskInput = document.getElementById("task");
// let addBtn = document.getElementById("btn add");
// let errorDiv = document.getElementById("error");
// let tbody = document.getElementById("todo-table-body");
// let updateBtn = document.getElementById("btn-update");

// function addTask() {
//   if (!taskInput.value) {
//     errorDiv.innerHTML = "Task is required.";
//   } else {
//     error.innerHTML = "";
//     let newTask = {
//       id: Date.now(),
//       task: taskInput.value,
//       status: "Pending",
//     };
//     todoLists.push(newTask);
//     taskInput.value = "";
//     displayTasks(todoLists);
//     console.log(todoLists);
//   }
// }

// function displayTasks(data) {
//   let tr = "";
//   if (data.length > 0) {
//     data.forEach((todo) => {
//       tr += `<tr><td>${todo.task}</td><td> ${todo.status} </td> <td> <button onclick="editTask(${todo.id})>Edit</button> <button onclick="deleteTask(${todo.id})">Delete</button></td> </tr>`;
//     });
//   } else {
//     tr = `<tr><td colspan="3">No Record</td></tr>`;
//   }
//   tbody.innerHTML = tr;
// }

// function deleteTask(deleteId) {
//   todoLists = todoLists.filter((todo) => todo.id !== deleteId);
//   displayTasks(todoLists);
// }

// function editTask(editId) {
//   let editData = todoLists.filter((todo) => todo.id === editId);
//   let taskValue = editData ? editData[0].task : "";
//   taskInput.value = taskValue;
//   updateBtn.style.display = "block";
//   addBtn.style.display = "none";
// }

let todoLists = [];
let taskInput = document.getElementById("task");
let errorDiv = document.getElementById("error");
let tbody = document.getElementById("todo-table-body");
let updateBtn = document.getElementById("btn-update");
function addTask() {
  if (taskInput.value.trim() === "") {
    errorDiv.innerHTML = "Task is required";
    return;
  }

  errorDiv.innerHTML = "";

  let newTask = {
    id: Date.now(),
    task: taskInput.value,
    status: "Pending",
  };

  todoLists.push(newTask);

  taskInput.value = "";

  displayTasks(todoLists);

  console.log(todoLists);
}

function displayTasks(data) {
  let tr = "";
  if (data.length > 0) {
    data.forEach((todo) => {
      tr += `
            <tr>
                <td>${todo.task}</td>
                <td>${todo.status}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editTask(${todo.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteTask(${todo.id})">Delete</button>
                </td>
            </tr>
        `;
    });
  } else {
    tr = `<tr><td colspan="3">No Record</td></tr>`;
  }
  tbody.innerHTML = tr;
}
function deleteTask(deleteId) {
  todoLists = todoLists.filter((todo) => todo.id !== deleteId);
  displayTasks(todoLists);
}
function editTask(editId) {
  let editData = todoLists.filter((todo) => todo.id === editId);
  let taskValue = editData ? editData[0].task : "";
  taskInput.value = taskValue;
  updateBtn.style.display = "block";
  updateBtn.setAttribute("data-id", editId);
  addBtn.style.display = "none";
}
updateBtn.addEventListener("click", (event) => {
  if (!taskInput.value) {
    errorDiv.innerHTML = "Task is required.";
  } else {
    errorDiv.innerHTML = "";
    let editId = Number(updateBtn.getAttribute("data-id"));
    todoLists = todoLists.map((todo) => {
      if (todo.id === editId) {
        return { ...todo, task: taskInput.value };
      } else {
        return todo;
      }
    });
    taskInput.value = "";
    updateBtn.style.display = "none";
    addBtn.style.display = "block";
    displayTasks(todoLists);
  }
});
