(function () {
  const STORAGE_KEY = "todos";

  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");
  const emptyState = document.getElementById("empty-state");
  const remainingCount = document.getElementById("remaining-count");
  const totalCount = document.getElementById("total-count");

  let todos = loadTodos();

  function loadTodos() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function render() {
    list.innerHTML = "";

    if (todos.length === 0) {
      emptyState.classList.remove("hidden");
      list.classList.add("hidden");
    } else {
      emptyState.classList.add("hidden");
      list.classList.remove("hidden");

      todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.className = "todo-item" + (todo.done ? " done" : "");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "todo-checkbox";
        checkbox.checked = todo.done;
        checkbox.addEventListener("change", () => toggleTodo(index));

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = todo.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn-delete";
        deleteBtn.innerHTML = "&#10005;";
        deleteBtn.setAttribute("aria-label", "Aufgabe löschen");
        deleteBtn.addEventListener("click", () => deleteTodo(index));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
      });
    }

    updateStats();
  }

  function updateStats() {
    const remaining = todos.filter((t) => !t.done).length;
    remainingCount.textContent = remaining;
    totalCount.textContent = todos.length;
  }

  function addTodo(text) {
    todos.push({ text: text.trim(), done: false });
    saveTodos();
    render();
  }

  function toggleTodo(index) {
    todos[index].done = !todos[index].done;
    saveTodos();
    render();
  }

  function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    render();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (text) {
      addTodo(text);
      input.value = "";
      input.focus();
    }
  });

  render();
})();
