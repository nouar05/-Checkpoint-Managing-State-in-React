# To-Do List App

A simple React to-do list app with add/edit/delete/complete functionality,
form validation, and persistence via `localStorage`.

## Features

- **Add tasks** — a form with Task Name and Description fields. Both fields
  are required; the form shows inline error messages and blocks submission
  until they're filled in.
- **Edit tasks** — click a task's ✏️ button to load its details into the
  same form (now in "edit mode"), make changes, and save or cancel.
- **Complete tasks** — click a task (or its checkbox) to toggle it between
  active and completed. Completed tasks are visually dimmed with a
  strikethrough and a green accent border.
- **Delete tasks** — click 🗑️, confirm the browser prompt, and the task is
  removed.
- **Filter tasks** — All / Active / Completed tabs above the list, plus a
  live count of remaining active tasks.
- **Persistence** — tasks are saved to `localStorage` on every change and
  reloaded automatically when the app starts, so your list survives page
  refreshes and browser restarts.

## Project structure

```
src/
  components/
    TaskForm.jsx    // add/edit form with validation
    TaskList.jsx     // filter tabs + renders TaskItem list
    TaskItem.jsx      // a single task row (checkbox, edit, delete)
  utils/
    storage.js        // localStorage load/save helpers
  App.jsx              // top-level state: tasks, editingTask, filter
  index.jsx            // React entry point
```

Each component and function has inline comments explaining its purpose —
see the source files for details.

## Running locally

```bash
npm install
npm start
```

The app will be available at http://localhost:3000.

## Notes & considerations

- Tasks are stored under the `todo-app.tasks` key in `localStorage`. Clearing
  your browser's site data (or using a different browser/incognito window)
  will reset the list.
- Task IDs are generated with `crypto.randomUUID()` when available, falling
  back to a timestamp — no backend or database is involved, everything is
  client-side only.
- The delete confirmation uses the browser's built-in `window.confirm()`
  dialog rather than a custom modal, to keep the app dependency-free; this
  could be swapped for a nicer custom modal later without changing any
  other logic.
- Filtering (All/Active/Completed) is implemented as the "optional feature"
  called out in the assignment. Sorting/due dates were left out to keep the
  scope focused, but `TaskList.jsx` is a natural place to add sorting logic
  if needed later.
