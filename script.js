const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const themeToggle = document.getElementById("theme-toggle");

const THEME_STORAGE_KEY = "todo-theme";
const LIGHT_THEME = "light";
const DARK_THEME = "dark";

function updateThemeToggleLabel(theme) {
  if (!themeToggle) {
    return;
  }

  const isDark = theme === DARK_THEME;
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme",
  );
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  updateThemeToggleLabel(theme);
}

function getInitialTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === LIGHT_THEME || savedTheme === DARK_THEME) {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? DARK_THEME
    : LIGHT_THEME;
}

let currentTheme = getInitialTheme();
applyTheme(currentTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME;
    applyTheme(currentTheme);
    localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
  });
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = todoInput.value.trim();
  if (!text) {
    return;
  }

  const listItem = document.createElement("li");
  listItem.className = "todo-item";

  const todoLabel = document.createElement("label");
  todoLabel.className = "todo-label";

  const completeCheckbox = document.createElement("input");
  completeCheckbox.type = "checkbox";
  completeCheckbox.className = "complete-checkbox";

  const todoText = document.createElement("span");
  todoText.className = "todo-text";
  todoText.textContent = text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", () => {
    listItem.remove();
  });

  completeCheckbox.addEventListener("change", () => {
    listItem.classList.toggle("completed", completeCheckbox.checked);
  });

  todoText.addEventListener("click", () => {
    completeCheckbox.checked = !completeCheckbox.checked;
    listItem.classList.toggle("completed", completeCheckbox.checked);
  });

  todoLabel.appendChild(completeCheckbox);
  todoLabel.appendChild(todoText);
  listItem.appendChild(todoLabel);
  listItem.appendChild(deleteButton);
  todoList.appendChild(listItem);

  todoInput.value = "";
  todoInput.focus();
});
