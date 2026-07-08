/**
 * TO-DO DEMO — DOM manipulation, events, hoisting
 * ------------------------------------------------
 * `tasks` holds our state in memory (array of {id, text, done}).
 * Every time it changes, we call render() to rebuild the <ul> from scratch.
 * This "state -> render" pattern is the same basic idea frameworks like
 * React use, just done by hand with plain DOM APIs.
 */

// HOISTING NOTE: addTask() is called on the lines right below, long before
// its own `function addTask(...)` declaration appears further down this
// file. That works because function declarations are hoisted — the whole
// function is registered before any code runs. Try the same trick with a
// `let`/`const` variable and you'd get a ReferenceError instead: those are
// hoisted too, but stay in a "temporal dead zone" until their line executes.

let tasks = [];
let nextId = 1;

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyMsg = document.getElementById('empty-msg');
const stats = document.getElementById('stats');

addTask('Learn about closures');
addTask('Practice DOM events');

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  tasks.push({ id: nextId++, text: trimmed, done: false });
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  render();
}

function render() {
  list.innerHTML = ''; // clear and rebuild — simplest mental model for DOM sync

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';

    const span = document.createElement('span');
    span.textContent = task.text;
    span.addEventListener('click', () => toggleTask(task.id));

    const delBtn = document.createElement('button');
    delBtn.className = 'del';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
  });

  emptyMsg.style.display = tasks.length === 0 ? 'block' : 'none';

  const done = tasks.filter((t) => t.done).length;
  stats.textContent = tasks.length
    ? `${done} of ${tasks.length} completed`
    : '';
}

// Form submit is the standard way to handle "press Enter or click Add"
// in one listener, and preventDefault() stops the page from reloading.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  addTask(input.value);
  input.value = '';
  input.focus();
});

/**
 * SCOPE NOTE: `nextId` and `tasks` are declared at module (top-level) scope,
 * so every function in this file can read and update them (closures again —
 * addTask, toggleTask, and deleteTask all close over the same `tasks`
 * variable). Variables declared *inside* render(), like `done` above, only
 * exist for that single function call and disappear afterward.
 */

render();
