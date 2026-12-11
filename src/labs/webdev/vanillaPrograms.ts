import type { WebPlaygroundProgramDef } from '../../types/lab';

export const VANILLA_WEB_PROGRAMS: WebPlaygroundProgramDef[] = [
  // Assignment 10: To-Do List Application
  {
    id: 'web-vanilla-todo-list',
    subjectId: 'webdev',
    order: 10,
    title: 'To-Do List Application',
    shortDescription:
      'Create, toggle, filter, and remove daily tasks using pure Vanilla JavaScript with clean DOM rendering.',
    conceptNote:
      'Reinforces unidirectional state updates, safe DOM node creation with textContent, active/completed filtering, and guarded persistence fallback.',
    kind: 'web-playground',
    availability: 'ready',
    category: 'Vanilla JavaScript',
    libraries: [],
    referenceLanguage: 'HTML/CSS/JS',
    assignmentQuestion:
      'Build a Vanilla JavaScript To-Do List application supporting task creation with blank-input validation, completion toggling, deletion, All/Active/Completed filtering, and live remaining task counts.',
    sourceNote:
      'Reconstructed educational implementation crafted for DOJO’s offline sandboxed playground (storage writes safely fall back to in-memory state when sandboxed).',
    focusTags: ['CRUD State', 'Safe DOM Rendering', 'Task Filtering'],
    starterHtml: `<main class="app">
  <header class="app-header">
    <div>
      <p class="eyebrow">VANILLA JAVASCRIPT · LAB 10</p>
      <h1>Daily Practice Tasks</h1>
    </div>
    <span class="counter" id="remaining-count">2 remaining</span>
  </header>

  <form id="todo-form" class="todo-form" novalidate>
    <input
      id="todo-input"
      type="text"
      placeholder="Add a new study or coding task..."
      autocomplete="off"
      aria-label="New task title"
    />
    <button type="submit" class="btn-primary">Add Task</button>
  </form>
  <p id="form-error" class="error-msg" role="alert" hidden></p>

  <div class="toolbar">
    <div class="filter-group" role="tablist" aria-label="Task filters">
      <button type="button" class="filter-btn active" data-filter="all" role="tab" aria-selected="true">All</button>
      <button type="button" class="filter-btn" data-filter="active" role="tab" aria-selected="false">Active</button>
      <button type="button" class="filter-btn" data-filter="completed" role="tab" aria-selected="false">Completed</button>
    </div>
    <button type="button" id="clear-completed" class="btn-ghost">Clear Completed</button>
  </div>

  <ul id="todo-list" class="todo-list" aria-live="polite"></ul>
  <p id="empty-state" class="empty-state" hidden>No tasks match this filter.</p>
</main>`,
    starterCss: `:root {
  --bg: #0d1013;
  --surface: #151a20;
  --surface-2: #1c222b;
  --ink: #f5f0e5;
  --muted: #9e998f;
  --accent: #ff5138;
  --success: #34d399;
  --border: rgba(245, 240, 229, 0.12);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--ink);
}

.app {
  max-width: 600px;
  margin: 0 auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 20px;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 18px;
}

.eyebrow {
  margin: 0 0 4px;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--accent);
}

h1 {
  margin: 0;
  font-size: 22px;
  letter-spacing: -0.02em;
}

.counter {
  font-family: ui-monospace, monospace;
  font-size: 12px;
  color: var(--muted);
  border: 1px solid var(--border);
  padding: 6px 10px;
  border-radius: 999px;
}

.todo-form {
  display: flex;
  gap: 8px;
}

.todo-form input {
  flex: 1;
  min-width: 0;
  background: var(--bg);
  color: var(--ink);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 14px;
}

.todo-form input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}

.btn-primary:hover { filter: brightness(1.08); }

.error-msg {
  margin: 8px 0 0;
  font-size: 12px;
  color: #fb7185;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin: 16px 0 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}

.filter-group {
  display: inline-flex;
  gap: 6px;
}

.filter-btn {
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
}

.filter-btn.active {
  background: rgba(255, 81, 56, 0.16);
  color: var(--ink);
  border-color: rgba(255, 81, 56, 0.5);
}

.btn-ghost {
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 12px;
  cursor: pointer;
}

.btn-ghost:hover { color: var(--ink); }

.todo-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 10px;
}

.todo-label {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
  cursor: pointer;
  font-size: 14px;
}

.todo-label input[type="checkbox"] {
  width: 17px;
  height: 17px;
  accent-color: var(--success);
  cursor: pointer;
}

.todo-text {
  overflow-wrap: anywhere;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: var(--muted);
}

.delete-btn {
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 5px 9px;
  font-size: 12px;
  cursor: pointer;
}

.delete-btn:hover {
  color: #fb7185;
  border-color: rgba(251, 113, 133, 0.45);
}

.empty-state {
  text-align: center;
  color: var(--muted);
  font-size: 13px;
  padding: 20px 8px 6px;
  margin: 0;
}`,
    starterJs: `const STORAGE_KEY = 'dojo_todo_lab_v1';

const defaultTasks = [
  { id: 1, text: 'Review DOM event delegation notes', completed: true },
  { id: 2, text: 'Practice binary search dry run', completed: false },
  { id: 3, text: 'Build accessible form validation', completed: false },
];

function safeLoadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultTasks.slice();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : defaultTasks.slice();
  } catch (_err) {
    return defaultTasks.slice();
  }
}

function safeSaveTasks(items) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (_err) {
    // Opaque sandboxed preview isolates host storage automatically
  }
}

let tasks = safeLoadTasks();
let currentFilter = 'all';
let nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const errorEl = document.getElementById('form-error');
const listEl = document.getElementById('todo-list');
const emptyEl = document.getElementById('empty-state');
const countEl = document.getElementById('remaining-count');
const clearBtn = document.getElementById('clear-completed');
const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

function render() {
  listEl.textContent = '';

  const visible = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  const remaining = tasks.filter((t) => !t.completed).length;
  countEl.textContent = remaining + (remaining === 1 ? ' remaining' : ' remaining');
  emptyEl.hidden = visible.length > 0;

  visible.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (task.completed ? ' completed' : '');

    const label = document.createElement('label');
    label.className = 'todo-label';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = task.text;

    label.appendChild(checkbox);
    label.appendChild(span);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'delete-btn';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(label);
    li.appendChild(delBtn);
    listEl.appendChild(li);
  });

  safeSaveTasks(tasks);
}

function addTask(text) {
  const task = { id: nextId++, text, completed: false };
  tasks.unshift(task);
  console.log('Added task:', task.text);
  render();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  const changed = tasks.find((t) => t.id === id);
  if (changed) {
    console.log((changed.completed ? 'Completed' : 'Reopened') + ':', changed.text);
  }
  render();
}

function deleteTask(id) {
  const target = tasks.find((t) => t.id === id);
  tasks = tasks.filter((t) => t.id !== id);
  if (target) console.log('Deleted task:', target.text);
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) {
    errorEl.textContent = 'Please enter a task title before adding.';
    errorEl.hidden = false;
    input.focus();
    return;
  }
  errorEl.hidden = true;
  addTask(value);
  input.value = '';
  input.focus();
});

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter || 'all';
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    console.log('Filter changed:', currentFilter);
    render();
  });
});

clearBtn.addEventListener('click', () => {
  const before = tasks.length;
  tasks = tasks.filter((t) => !t.completed);
  console.log('Cleared completed tasks:', before - tasks.length);
  render();
});

render();`,
    referenceCode: `<!-- Editable directly inside the DOJO Web Playground (HTML / CSS / JS tabs). -->`,
  },

  // Assignment 11: Theme Switcher
  {
    id: 'web-vanilla-theme-switcher',
    subjectId: 'webdev',
    order: 11,
    title: 'Theme Switcher',
    shortDescription:
      'Switch between dark ink, warm paper light, and high-contrast themes strictly isolated inside the preview document.',
    conceptNote:
      'Teaches documentElement data-theme attributes, CSS custom properties, isolated token previews, and contrast-safe UI palettes.',
    kind: 'web-playground',
    availability: 'ready',
    category: 'Vanilla JavaScript',
    libraries: [],
    referenceLanguage: 'HTML/CSS/JS',
    assignmentQuestion:
      'Implement a Vanilla JavaScript Theme Switcher using CSS custom properties and a root data-theme attribute. Switching themes must dynamically update surface, text, and accent tokens cleanly inside the preview document.',
    sourceNote:
      'Reconstructed educational implementation designed for strict iframe isolation so theme changes never leak into the host DOJO workspace.',
    focusTags: ['CSS Custom Properties', 'data-theme Attribute', 'Contrast Tokens'],
    starterHtml: `<main class="theme-stage">
  <header class="stage-header">
    <div>
      <p class="eyebrow">VANILLA JAVASCRIPT · LAB 11</p>
      <h1>Isolated Theme Switcher</h1>
      <p class="subtitle">Switches CSS custom properties on <code>document.documentElement</code> inside this sandbox only.</p>
    </div>
    <span class="active-badge" id="active-theme-label">Theme: Dark Ink</span>
  </header>

  <section class="switcher" role="radiogroup" aria-label="Select preview theme">
    <button type="button" class="theme-btn active" data-theme-choice="dark" role="radio" aria-checked="true">
      Dark Ink
    </button>
    <button type="button" class="theme-btn" data-theme-choice="light" role="radio" aria-checked="false">
      Warm Paper
    </button>
    <button type="button" class="theme-btn" data-theme-choice="contrast" role="radio" aria-checked="false">
      High Contrast
    </button>
  </section>

  <section class="preview-card">
    <div class="card-top">
      <span class="tag">LIVE COMPONENT PREVIEW</span>
      <span class="ratio" id="contrast-note">AA / AAA Readable</span>
    </div>
    <h2>Discipline Meets Code</h2>
    <p>
      CSS custom properties decouple visual theming from layout rules. Changing a single
      <code>data-theme</code> attribute propagates new tokens across every surface, border, and button.
    </p>
    <div class="preview-actions">
      <button type="button" class="cta-primary" id="sample-action">Test Primary Action</button>
      <button type="button" class="cta-secondary" id="cycle-theme">Cycle Next Theme</button>
    </div>
  </section>

  <section class="token-grid" aria-label="Active CSS custom property values">
    <div class="token-card">
      <span class="swatch swatch-bg"></span>
      <div>
        <strong>--bg</strong>
        <code id="tok-bg">#0d1013</code>
      </div>
    </div>
    <div class="token-card">
      <span class="swatch swatch-surface"></span>
      <div>
        <strong>--surface</strong>
        <code id="tok-surface">#151a20</code>
      </div>
    </div>
    <div class="token-card">
      <span class="swatch swatch-ink"></span>
      <div>
        <strong>--ink</strong>
        <code id="tok-ink">#f5f0e5</code>
      </div>
    </div>
    <div class="token-card">
      <span class="swatch swatch-accent"></span>
      <div>
        <strong>--accent</strong>
        <code id="tok-accent">#ff5138</code>
      </div>
    </div>
  </section>
</main>`,
    starterCss: `:root,
:root[data-theme="dark"] {
  --bg: #0d1013;
  --surface: #151a20;
  --surface-2: #1d242d;
  --ink: #f5f0e5;
  --muted: #a8a298;
  --accent: #ff5138;
  --accent-ink: #ffffff;
  --border: rgba(245, 240, 229, 0.14);
}

:root[data-theme="light"] {
  --bg: #f5f0e5;
  --surface: #fffdf8;
  --surface-2: #ebe4d6;
  --ink: #16191d;
  --muted: #58544b;
  --accent: #d93822;
  --accent-ink: #ffffff;
  --border: rgba(22, 25, 29, 0.14);
}

:root[data-theme="contrast"] {
  --bg: #000000;
  --surface: #0b0e14;
  --surface-2: #161b26;
  --ink: #ffffff;
  --muted: #d9e2ec;
  --accent: #ffd43b;
  --accent-ink: #000000;
  --border: #ffffff;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 20px;
  font-family: system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--ink);
  transition: background-color 180ms ease, color 180ms ease;
}

.theme-stage {
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stage-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.eyebrow {
  margin: 0 0 4px;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--accent);
}

h1 {
  margin: 0 0 6px;
  font-size: 22px;
}

.subtitle {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}

.active-badge {
  font-family: ui-monospace, monospace;
  font-size: 12px;
  padding: 6px 11px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
}

.switcher {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.theme-btn {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--ink);
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}

.theme-btn.active {
  background: var(--accent);
  color: var(--accent-ink);
  border-color: var(--accent);
}

.preview-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 18px;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: var(--muted);
}

.preview-card h2 {
  margin: 0 0 8px;
  font-size: 18px;
}

.preview-card p {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.55;
  color: var(--muted);
}

.preview-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cta-primary {
  background: var(--accent);
  color: var(--accent-ink);
  border: none;
  border-radius: 9px;
  padding: 9px 14px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}

.cta-secondary {
  background: var(--surface-2);
  color: var(--ink);
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 9px 14px;
  font-size: 13px;
  cursor: pointer;
}

.token-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.token-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 12px;
}

.swatch {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  border: 1px solid var(--border);
  flex-shrink: 0;
}

.swatch-bg { background: var(--bg); }
.swatch-surface { background: var(--surface); }
.swatch-ink { background: var(--ink); }
.swatch-accent { background: var(--accent); }

.token-card strong {
  display: block;
  font-size: 12px;
}

.token-card code {
  font-size: 11px;
  color: var(--muted);
}`,
    starterJs: `const THEMES = {
  dark: { label: 'Dark Ink', contrast: 'High-comfort dark palette' },
  light: { label: 'Warm Paper', contrast: 'Daylight paper palette' },
  contrast: { label: 'High Contrast', contrast: 'AAA crisp border palette' },
};

const ORDER = ['dark', 'light', 'contrast'];
let activeTheme = 'dark';

const root = document.documentElement;
const badgeEl = document.getElementById('active-theme-label');
const contrastEl = document.getElementById('contrast-note');
const buttons = Array.from(document.querySelectorAll('.theme-btn'));
const cycleBtn = document.getElementById('cycle-theme');
const sampleActionBtn = document.getElementById('sample-action');

function updateTokenReadout() {
  const styles = getComputedStyle(root);
  document.getElementById('tok-bg').textContent = styles.getPropertyValue('--bg').trim();
  document.getElementById('tok-surface').textContent = styles.getPropertyValue('--surface').trim();
  document.getElementById('tok-ink').textContent = styles.getPropertyValue('--ink').trim();
  document.getElementById('tok-accent').textContent = styles.getPropertyValue('--accent').trim();
}

function applyTheme(themeKey) {
  if (!THEMES[themeKey]) return;
  activeTheme = themeKey;
  root.setAttribute('data-theme', themeKey);
  badgeEl.textContent = 'Theme: ' + THEMES[themeKey].label;
  contrastEl.textContent = THEMES[themeKey].contrast;

  buttons.forEach((btn) => {
    const isActive = btn.dataset.themeChoice === themeKey;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });

  try {
    window.localStorage.setItem('dojo_theme_lab_v1', themeKey);
  } catch (_err) {
    // Sandboxed iframe isolates host storage
  }

  updateTokenReadout();
  console.log('Applied preview theme:', themeKey);
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice));
});

cycleBtn.addEventListener('click', () => {
  const next = ORDER[(ORDER.indexOf(activeTheme) + 1) % ORDER.length];
  applyTheme(next);
});

sampleActionBtn.addEventListener('click', () => {
  console.log('Primary button clicked under theme:', activeTheme);
});

applyTheme('dark');`,
    referenceCode: `<!-- Editable directly inside the DOJO Web Playground (HTML / CSS / JS tabs). -->`,
  },

  // Assignment 12: Interactive Table with Event Delegation
  {
    id: 'web-vanilla-table-delegation',
    subjectId: 'webdev',
    order: 12,
    title: 'Interactive Table with Event Delegation',
    shortDescription:
      'Handle row selection, status toggles, row deletion, and dynamically added rows with one delegated listener on tbody.',
    conceptNote:
      'Demonstrates event bubbling, Event.target.closest(), memory-efficient delegation for dynamic DOM nodes, and live event-target tracing.',
    kind: 'web-playground',
    availability: 'ready',
    category: 'Vanilla JavaScript',
    libraries: [],
    referenceLanguage: 'HTML/CSS/JS',
    assignmentQuestion:
      'Create an interactive data table powered by a single delegated click listener attached to <tbody>. Clicking rows must select them, action buttons must toggle status or delete rows, and newly added rows must work automatically without adding extra listeners.',
    sourceNote:
      'Reconstructed educational implementation demonstrating native DOM event delegation and bubbling trace inspection.',
    focusTags: ['Event Delegation', 'Event Bubbling', 'Dynamic Table Rows'],
    starterHtml: `<main class="table-lab">
  <header class="lab-head">
    <div>
      <p class="eyebrow">VANILLA JAVASCRIPT · LAB 12</p>
      <h1>Event Delegation Table</h1>
    </div>
    <button type="button" id="add-row-btn" class="btn-accent">+ Add Student Row</button>
  </header>

  <div class="trace-bar" id="event-trace" aria-live="polite">
    Click any row or button — handled by 1 listener on <code>&lt;tbody&gt;</code>.
  </div>

  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>Roll</th>
          <th>Student</th>
          <th>Track</th>
          <th>Status</th>
          <th class="col-actions">Actions</th>
        </tr>
      </thead>
      <tbody id="delegated-tbody"></tbody>
    </table>
  </div>

  <footer class="selection-bar">
    <span>Selected Row: <strong id="selected-summary">None</strong></span>
    <span>Total Rows: <strong id="row-count">0</strong></span>
  </footer>
</main>`,
    starterCss: `:root {
  --bg: #0d1013;
  --surface: #151a20;
  --surface-2: #1c222b;
  --ink: #f5f0e5;
  --muted: #a19c92;
  --accent: #ff5138;
  --ok: #34d399;
  --border: rgba(245, 240, 229, 0.12);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 18px;
  font-family: system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--ink);
}

.table-lab {
  max-width: 720px;
  margin: 0 auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 18px;
}

.lab-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.eyebrow {
  margin: 0 0 4px;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--accent);
}

h1 {
  margin: 0;
  font-size: 20px;
}

.btn-accent {
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: 9px;
  padding: 8px 14px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}

.trace-bar {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 9px 12px;
  font-family: ui-monospace, monospace;
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 14px;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 12px;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.data-table th,
.data-table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid var(--border);
}

.data-table thead th {
  background: var(--surface-2);
  font-family: ui-monospace, monospace;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
}

.data-table tbody tr {
  cursor: pointer;
  transition: background-color 140ms ease;
}

.data-table tbody tr:hover {
  background: rgba(245, 240, 229, 0.04);
}

.data-table tbody tr.selected {
  background: rgba(255, 81, 56, 0.14);
}

.status-chip {
  display: inline-block;
  padding: 3px 8px;
  border-radius: 999px;
  font-family: ui-monospace, monospace;
  font-size: 11px;
}

.status-chip.ready {
  background: rgba(52, 211, 153, 0.15);
  color: var(--ok);
}

.status-chip.review {
  background: rgba(251, 191, 36, 0.16);
  color: #fbbf24;
}

.col-actions {
  white-space: nowrap;
}

.row-btn {
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--border);
  border-radius: 7px;
  padding: 4px 8px;
  font-size: 11px;
  cursor: pointer;
  margin-right: 6px;
}

.row-btn:hover { border-color: var(--ink); }

.row-btn.danger:hover {
  color: #fb7185;
  border-color: rgba(251, 113, 133, 0.5);
}

.selection-bar {
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--muted);
}

.selection-bar strong { color: var(--ink); }`,
    starterJs: `const INITIAL_ROWS = [
  { id: 'BCA-101', name: 'Aarav Sen', track: 'JavaScript DOM', status: 'Verified' },
  { id: 'BCA-102', name: 'Meera Das', track: 'jQuery UI', status: 'In Review' },
  { id: 'BCA-103', name: 'Rohan Roy', track: 'Bootstrap Grid', status: 'Verified' },
  { id: 'BCA-104', name: 'Ananya Bose', track: 'Vanilla JS', status: 'In Review' },
];

const EXTRA_NAMES = ['Priya Nair', 'Kabir Dutta', 'Nisha Verma', 'Arjun Pal'];
const EXTRA_TRACKS = ['DOM Events', 'CSS Architecture', 'Responsive UI', 'Async JS'];

let rows = INITIAL_ROWS.slice();
let selectedId = null;
let extraIndex = 0;

const tbody = document.getElementById('delegated-tbody');
const traceEl = document.getElementById('event-trace');
const selectedEl = document.getElementById('selected-summary');
const countEl = document.getElementById('row-count');
const addRowBtn = document.getElementById('add-row-btn');

function renderRows() {
  tbody.textContent = '';

  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.dataset.rowId = row.id;
    tr.setAttribute('aria-selected', String(row.id === selectedId));
    if (row.id === selectedId) tr.classList.add('selected');

    const tdId = document.createElement('td');
    tdId.textContent = row.id;

    const tdName = document.createElement('td');
    tdName.textContent = row.name;

    const tdTrack = document.createElement('td');
    tdTrack.textContent = row.track;

    const tdStatus = document.createElement('td');
    const chip = document.createElement('span');
    chip.className = 'status-chip ' + (row.status === 'Verified' ? 'ready' : 'review');
    chip.textContent = row.status;
    tdStatus.appendChild(chip);

    const tdActions = document.createElement('td');
    tdActions.className = 'col-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'row-btn';
    toggleBtn.dataset.action = 'toggle-status';
    toggleBtn.textContent = 'Toggle';

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'row-btn danger';
    delBtn.dataset.action = 'delete';
    delBtn.textContent = 'Delete';

    tdActions.appendChild(toggleBtn);
    tdActions.appendChild(delBtn);

    tr.appendChild(tdId);
    tr.appendChild(tdName);
    tr.appendChild(tdTrack);
    tr.appendChild(tdStatus);
    tr.appendChild(tdActions);
    tbody.appendChild(tr);
  });

  const active = rows.find((r) => r.id === selectedId);
  selectedEl.textContent = active ? active.id + ' · ' + active.name : 'None';
  countEl.textContent = String(rows.length);
}

// Single delegated listener handles ALL rows (including dynamically appended rows)
tbody.addEventListener('click', (event) => {
  const rowEl = event.target.closest('tr[data-row-id]');
  if (!rowEl || !tbody.contains(rowEl)) return;

  const rowId = rowEl.dataset.rowId;
  const actionBtn = event.target.closest('button[data-action]');

  if (actionBtn) {
    const action = actionBtn.dataset.action;
    if (action === 'toggle-status') {
      rows = rows.map((r) =>
        r.id === rowId ? { ...r, status: r.status === 'Verified' ? 'In Review' : 'Verified' } : r
      );
      traceEl.textContent = 'Delegated action="toggle-status" on ' + rowId + ' via <tbody>';
      console.log('Delegated toggle-status:', rowId);
      renderRows();
      return;
    }
    if (action === 'delete') {
      rows = rows.filter((r) => r.id !== rowId);
      if (selectedId === rowId) selectedId = null;
      traceEl.textContent = 'Delegated action="delete" removed ' + rowId + ' via <tbody>';
      console.log('Delegated delete:', rowId);
      renderRows();
      return;
    }
  }

  selectedId = rowId;
  traceEl.textContent = 'Delegated row select on ' + rowId + ' (target: <' + event.target.tagName.toLowerCase() + '>)';
  console.log('Selected row:', rowId);
  renderRows();
});

addRowBtn.addEventListener('click', () => {
  const num = 105 + extraIndex;
  const newRow = {
    id: 'BCA-' + num,
    name: EXTRA_NAMES[extraIndex % EXTRA_NAMES.length],
    track: EXTRA_TRACKS[extraIndex % EXTRA_TRACKS.length],
    status: 'In Review',
  };
  extraIndex += 1;
  rows.push(newRow);
  traceEl.textContent = 'Appended ' + newRow.id + ' — works immediately with existing <tbody> listener.';
  console.log('Added dynamic row:', newRow.id);
  renderRows();
});

renderRows();`,
    referenceCode: `<!-- Editable directly inside the DOJO Web Playground (HTML / CSS / JS tabs). -->`,
  },
];
