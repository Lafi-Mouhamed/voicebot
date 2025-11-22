const input = document.getElementById('new-task');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
function addTask() {
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  li.onclick = () => li.classList.toggle('checked');
  taskList.appendChild(li);
  input.value = '';
}
addBtn.onclick = addTask;
input.onkeydown = (e) => { if (e.key === 'Enter') addTask(); };
