// Small wrapper around localStorage so the rest of the app never talks
// to `window.localStorage` directly. Keeping it in one place makes it
// easy to swap storage strategies later (e.g. sessionStorage, a backend API)
// without touching any component code.

const STORAGE_KEY = 'todo-app.tasks';

/**
 * Reads the saved task list from localStorage.
 * Returns an empty array if nothing is stored yet, or if the stored
 * value is corrupted/unparsable (so the app never crashes on load).
 */
export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load tasks from localStorage:', error);
    return [];
  }
}

/**
 * Persists the given task list to localStorage.
 * Called every time the task list changes (add/edit/delete/toggle).
 */
export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks to localStorage:', error);
  }
}
