const STORAGE_KEY = "todo_app_items_v1";

const list = document.getElementById("todo-list");
const itemCountSpan = document.getElementById("item-count");
const uncheckedCountSpan = document.getElementById("unchecked-count");

let todos = [];
let nextId = 1;

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ todos, nextId }));
  } catch (err) {
    console.error("Помилка збереження у localStorage:", err);
  }
}

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      todos = parsed;
      const maxId = todos.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0);
      nextId = maxId + 1;
    } else if (parsed && Array.isArray(parsed.todos)) {
      todos = parsed.todos;
      nextId = Number(parsed.nextId) || 1;
    }
  } catch (err) {
    console.error("Помилка читання з localStorage:", err);
  }
}

function newTodo() {
  const title = prompt("Введіть нове завдання:");
  if (title === null) return;

  const trimmed = title.trim();
  if (!trimmed) {
    alert("Назва завдання не може бути порожньою");
    return;
  }

  const todo = {
    id: nextId++,
    text: trimmed,
    checked: false,
  };

  todos.push(todo);
  console.log("Поточний масив todos:", todos);

  render();
  updateCounter();
  saveTodos();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  render();
  updateCounter();
  saveTodos();
}

function checkTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, checked: !todo.checked } : todo
  );
  render();
  updateCounter();
  saveTodos();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderTodo(todo) {
  const checkedAttr = todo.checked ? "checked" : "";
  const textClass = todo.checked
    ? "text-success text-decoration-line-through"
    : "";

  return `
    <li class="list-group-item d-flex align-items-center justify-content-between">
      <div class="d-flex align-items-center">
        <input
          type="checkbox"
          class="form-check-input me-2"
          id="${todo.id}"
          ${checkedAttr}
          onchange="checkTodo(${todo.id})"
        />
        <label for="${todo.id}" class="form-check-label">
          <span class="${textClass}">${escapeHtml(todo.text)}</span>
        </label>
      </div>
      <button
        type="button"
        class="btn btn-danger btn-sm"
        onclick="deleteTodo(${todo.id})"
      >delete</button>
    </li>
  `;
}

function render() {
  list.innerHTML = todos.map(renderTodo).join("");
}

function updateCounter() {
  itemCountSpan.textContent = todos.length;
  uncheckedCountSpan.textContent = todos.filter((todo) => !todo.checked).length;
}

loadTodos();
render();
updateCounter();