let tasks = [];

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    const taskText = document.createElement('span');
    taskText.textContent = task.name;
    taskText.className = 'task-text' + (task.completed ? ' completed' : '');

    const status = document.createElement('span');
    status.className = 'status';
    status.textContent = task.completed ? '(Completed)' : '(Pending)';

    const icons = document.createElement('div');
    icons.className = 'icons';

    const toggleBtn = document.createElement('i');
    toggleBtn.textContent = task.completed ? '↩️' : '✅';
    toggleBtn.title = 'Toggle Complete';
    toggleBtn.onclick = () => toggleTask(index);

    const editBtn = document.createElement('i');
    editBtn.textContent = '✏️';
    editBtn.title = 'Edit';
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement('i');
    deleteBtn.textContent = '🗑️';
    deleteBtn.title = 'Delete';
    deleteBtn.onclick = () => deleteTask(index);

    icons.append(toggleBtn, editBtn, deleteBtn);
    li.append(taskText, status, icons);
    taskList.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById('taskInput');
  const taskName = input.value.trim();

  if (taskName !== '') {
    tasks.push({ name: taskName, completed: false });
    input.value = '';
    renderTasks();
  }
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function editTask(index) {
  const newName = prompt("Edit task:", tasks[index].name);
  if (newName) {
    tasks[index].name = newName.trim();
    renderTasks();
  }
}

renderTasks();
