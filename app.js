'use strict';

const STORAGE_KEY = 'todos';
const THEME_KEY = 'theme'; // index.html 的 inline script 也使用這個 key
const FILTER_KEY = 'filter';
const FILTERS = ['all', 'active', 'completed'];

const form = document.querySelector('#add-form');
const input = document.querySelector('#new-todo');
const list = document.querySelector('#todo-list');
const empty = document.querySelector('#empty');
const count = document.querySelector('#count');
const clearButton = document.querySelector('#clear-completed');
const filterButtons = document.querySelectorAll('[data-filter]');
const themeSelect = document.querySelector('#theme-select');
const themeStatus = document.querySelector('#theme-status');
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

let todos = load();
let filter = loadFilter();
let editingId = null;

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(data)) return [];
    return data.filter((t) => t && typeof t.id === 'string' && typeof t.title === 'string');
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('無法儲存待辦事項', error);
  }
}

function loadFilter() {
  try {
    const value = localStorage.getItem(FILTER_KEY);
    return FILTERS.includes(value) ? value : 'all';
  } catch {
    return 'all';
  }
}

// 只在本分頁改變篩選時寫入；若在 render() 寫入，舊分頁會蓋掉其他分頁選的值
function setFilter(nextFilter) {
  filter = nextFilter;
  try {
    localStorage.setItem(FILTER_KEY, filter);
  } catch (error) {
    console.error('無法儲存篩選設定', error);
  }
}

function update(nextTodos) {
  todos = nextTodos;
  save();
  render();
}

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function createButton(label, className, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `link ${className}`;
  button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
}

function startEdit(id) {
  editingId = id;
  render();
}

function createEditor(todo) {
  const editor = document.createElement('input');
  editor.type = 'text';
  editor.className = 'title';
  editor.value = todo.title;
  editor.maxLength = 200;
  editor.setAttribute('aria-label', '編輯待辦事項');

  // Enter、Escape、失焦都可能觸發，只處理第一次
  let done = false;
  const finish = (commit) => {
    if (done) return;
    done = true;
    editingId = null;
    const title = editor.value.trim();
    if (!commit) return render();
    if (!title) return update(todos.filter((t) => t.id !== todo.id));
    update(todos.map((t) => (t.id === todo.id ? { ...t, title } : t)));
  };

  editor.addEventListener('keydown', (event) => {
    // 中文輸入法選字中的 Enter / Escape 不處理
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Enter') finish(true);
    if (event.key === 'Escape') finish(false);
  });
  editor.addEventListener('blur', () => finish(true));

  return editor;
}

function createItem(todo) {
  const item = document.createElement('li');
  item.className = todo.completed ? 'todo completed' : 'todo';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = Boolean(todo.completed);
  checkbox.setAttribute('aria-label', `完成：${todo.title}`);
  checkbox.addEventListener('change', () => {
    update(todos.map((t) => (t.id === todo.id ? { ...t, completed: checkbox.checked } : t)));
  });
  item.append(checkbox);

  if (todo.id === editingId) {
    item.append(createEditor(todo));
    return item;
  }

  const title = document.createElement('span');
  title.className = 'title';
  title.textContent = todo.title;
  title.addEventListener('dblclick', () => startEdit(todo.id));

  item.append(
    title,
    createButton('編輯', 'edit', () => startEdit(todo.id)),
    createButton('刪除', 'delete', () => update(todos.filter((t) => t.id !== todo.id))),
  );
  return item;
}

function render() {
  const visible = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  list.replaceChildren(...visible.map(createItem));
  list.querySelector('input[type="text"]')?.focus();

  const messages = { all: '目前沒有待辦事項', active: '沒有未完成的事項', completed: '沒有已完成的事項' };
  empty.textContent = messages[filter];
  empty.hidden = visible.length > 0;

  const remaining = todos.filter((t) => !t.completed).length;
  count.textContent = `剩餘 ${remaining} 項`;
  clearButton.hidden = remaining === todos.length;

  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  });
}

function renderThemeStatus() {
  const theme = document.documentElement.dataset.theme || (darkQuery.matches ? 'dark' : 'light');
  themeStatus.textContent = `目前為${theme === 'dark' ? '深色' : '淺色'}`;
}

themeSelect.addEventListener('change', () => {
  const theme = themeSelect.value;
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    if (theme === 'system') localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('無法儲存外觀設定', error);
  }
  renderThemeStatus();
});

darkQuery.addEventListener('change', renderThemeStatus);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  input.value = '';
  if (filter === 'completed') setFilter('all');
  update([...todos, { id: createId(), title, completed: false }]);
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setFilter(button.dataset.filter);
    render();
  });
});

clearButton.addEventListener('click', () => update(todos.filter((t) => !t.completed)));

// 其他分頁修改資料時同步畫面
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  todos = load();
  render();
});

themeSelect.value = document.documentElement.dataset.theme || 'system';
renderThemeStatus();
render();
