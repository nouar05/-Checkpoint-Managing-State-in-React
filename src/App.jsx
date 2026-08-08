import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { loadTasks, saveTasks } from './utils/storage.js';
import './App.css';

/**
 * App
 *
 * Owns all the state for the to-do list:
 *   - `tasks`: the full list of task objects
 *   - `editingTask`: the task currently being edited (null when adding)
 *   - `filter`: which subset of tasks TaskList should show
 *
 * Responsible for:
 *   - Loading tasks from localStorage on first render
 *   - Saving tasks to localStorage whenever the list changes
 *   - Add / edit / delete / toggle-complete handlers, passed down as props
 */
function App() {
  // Lazy initializer so localStorage is only read once, on mount.
  const [tasks, setTasks] = useState(() => loadTasks());
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');

  // Persist to localStorage every time the task list changes.
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Adds a brand new task with a unique id and completed = false.
  const handleAddTask = ({ name, description }) => {
    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      name,
      description,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Applies edited name/description to the task currently being edited.
  const handleUpdateTask = ({ name, description }) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === editingTask.id ? { ...task, name, description } : task
      )
    );
    setEditingTask(null);
  };

  // Flips a task's completed flag.
  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Removes a task from the list (confirmation already happened in TaskItem).
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    // If the task being deleted was mid-edit, close the edit form too.
    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  };

  // Puts a task into "edit mode" - TaskForm will pre-fill with its data.
  const handleStartEdit = (task) => {
    setEditingTask(task);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📝 To-Do List</h1>
        <p>Stay on top of your tasks — saved automatically in your browser</p>
      </header>

      <main className="App-main">
        <TaskForm
          key={editingTask ? editingTask.id : 'add'}
          initialTask={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleAddTask}
          onCancel={handleCancelEdit}
        />

        <TaskList
          tasks={tasks}
          filter={filter}
          onFilterChange={setFilter}
          onToggleComplete={handleToggleComplete}
          onEdit={handleStartEdit}
          onDelete={handleDeleteTask}
        />
      </main>
    </div>
  );
}

export default App;
