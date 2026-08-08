import React from 'react';
import './TaskItem.css';

/**
 * TaskItem
 *
 * Renders a single task. Clicking the task body toggles its completed
 * state. Completed tasks get a visually distinct (dimmed/strikethrough)
 * style. Edit and Delete buttons are separate controls so clicking them
 * doesn't also toggle completion (handled via stopPropagation).
 *
 * Props:
 *   - task: { id, name, description, completed }
 *   - onToggleComplete(id)
 *   - onEdit(task)   -> tells the parent to open the edit form for this task
 *   - onDelete(id)   -> asks for confirmation, then removes the task
 */
function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  const handleDeleteClick = (e) => {
    e.stopPropagation();
    // Simple browser confirmation dialog before deleting, as required.
    const confirmed = window.confirm(
      `Delete "${task.name}"? This cannot be undone.`
    );
    if (confirmed) {
      onDelete(task.id);
    }
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    onEdit(task);
  };

  return (
    <li
      className={`task-item ${task.completed ? 'task-item-completed' : ''}`}
      onClick={() => onToggleComplete(task.id)}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
        onClick={(e) => e.stopPropagation()}
        className="task-checkbox"
        aria-label={`Mark "${task.name}" as ${
          task.completed ? 'active' : 'completed'
        }`}
      />

      <div className="task-content">
        <h3 className="task-name">{task.name}</h3>
        <p className="task-description">{task.description}</p>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="icon-btn edit-btn"
          onClick={handleEditClick}
          aria-label="Edit task"
        >
          ✏️
        </button>
        <button
          type="button"
          className="icon-btn delete-btn"
          onClick={handleDeleteClick}
          aria-label="Delete task"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
