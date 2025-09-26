const tasks = [];

document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  const name = document.getElementById("taskName").value;
  const startDate = document.getElementById("startDate").value;
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;
  const status = document.getElementById("status").value;

  if (!name || !startDate || !dueDate) {
    alert("Please fill all fields");
    return;
  }

  const newTask = { name, startDate, dueDate, priority, status };
  tasks.push(newTask);
  renderTasks();
  clearInputs();
}

function renderTasks() {
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";

  tasks.forEach((task, index) => {
    const row = document.createElement("tr");
    row.setAttribute("data-index", index);

    row.innerHTML = `
      <td>${task.name}</td>
      <td>${task.startDate}</td>
      <td>${task.dueDate}</td>
      <td>${task.priority}</td>
      <td>${task.status}</td>
      <td>
        <button class="action-btn edit-btn" onclick="editTask(${index})">Edit</button>
        <button class="action-btn delete-btn" onclick="deleteTask(${index})">Delete</button>
      </td>
    `;

    tbody.appendChild(row);
  });
}

function clearInputs() {
  document.getElementById("taskName").value = "";
  document.getElementById("startDate").value = "";
  document.getElementById("dueDate").value = "";
  document.getElementById("priority").value = "Medium";
  document.getElementById("status").value = "Pending";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function editTask(index) {
  const row = document.querySelector(`#tbody tr[data-index='${index}']`);
  const task = tasks[index];
  const cells = row.getElementsByTagName("td");

  cells[0].innerHTML = `<input type="text" value="${task.name}" id="editName${index}">`;
  cells[1].innerHTML = `<input type="date" value="${task.startDate}" id="editStart${index}">`;
  cells[2].innerHTML = `<input type="date" value="${task.dueDate}" id="editDue${index}">`;
  cells[3].innerHTML = `
    <select id="editPriority${index}">
      <option value="Low" ${task.priority==="Low"?"selected":""}>Low</option>
      <option value="Medium" ${task.priority==="Medium"?"selected":""}>Medium</option>
      <option value="High" ${task.priority==="High"?"selected":""}>High</option>
    </select>
  `;
  cells[4].innerHTML = `
    <select id="editStatus${index}">
      <option value="Pending" ${task.status==="Pending"?"selected":""}>Pending</option>
      <option value="In Progress" ${task.status==="In Progress"?"selected":""}>In Progress</option>
      <option value="Completed" ${task.status==="Completed"?"selected":""}>Completed</option>
    </select>
  `;

  cells[5].innerHTML = `<button class="action-btn save-btn" onclick="saveTask(${index})">Save</button>`;
}

function saveTask(index) {
  const task = tasks[index];

  task.name = document.getElementById(`editName${index}`).value;
  task.startDate = document.getElementById(`editStart${index}`).value;
  task.dueDate = document.getElementById(`editDue${index}`).value;
  task.priority = document.getElementById(`editPriority${index}`).value;
  task.status = document.getElementById(`editStatus${index}`).value;

  renderTasks();
}
