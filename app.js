const form = document.querySelector('#taskForm');
const input = document.querySelector('#taskInput');
const list = document.querySelector('#taskList');
const status = document.querySelector('#status');
let tasks = [];
function persist() {}

function render() {
  list.replaceChildren();
  const visible = tasks;
  for (const task of visible) {
    const row = document.createElement('li');
    const label = document.createElement('label');
    const title = document.createElement('span');
    title.textContent = task.name;
    title.classList.toggle('done', task.done);
    
    label.append(title);
    row.append(label);
    
    list.append(row);
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = input.value.trim();
  if (!name) return;
  tasks.push({ name, done: false });
  status.textContent = 'Task added.';
  persist();
  input.value = '';
  input.focus();
  render();
});
render();
