import React, { useState } from 'react';
import './TaskForm.css';

/**
 * TaskForm
 *
 * Reusable form used for BOTH creating a new task and editing an existing
 * one. Which mode it's in is decided by the parent:
 *   - `initialTask` is null/undefined  -> "add" mode (blank fields)
 *   - `initialTask` is a task object   -> "edit" mode (pre-filled fields)
 *
 * Props:
 *   - initialTask: the task being edited, or null when adding a new task
 *   - onSubmit(taskData): called with { name, description } once validation passes
 *   - onCancel(): called when the user cancels (only relevant in edit mode)
 */
function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [name, setName] = useState(initialTask ? initialTask.name : '');
  const [description, setDescription] = useState(
    initialTask ? initialTask.description : ''
  );
  // Tracks validation error messages per field.
  const [errors, setErrors] = useState({});

  const isEditMode = Boolean(initialTask);

  // Validates the form. Returns true if valid, false otherwise,
  // and populates `errors` with a message for any empty field.
  const validate = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = 'Task name is required.';
    }
    if (!description.trim()) {
      newErrors.description = 'Task description is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({ name: name.trim(), description: description.trim() });

    // Reset the form after a successful add (not needed in edit mode,
    // since the form is unmounted/closed right after submitting).
    if (!isEditMode) {
      setName('');
      setDescription('');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h2 className="task-form-title">
        {isEditMode ? 'Edit Task' : 'Add a New Task'}
      </h2>

      <div className="form-field">
        <label htmlFor="task-name">Task name</label>
        <input
          id="task-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Buy groceries"
          className={errors.name ? 'input-error' : ''}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add some details about this task..."
          rows="3"
          className={errors.description ? 'input-error' : ''}
        />
        {errors.description && (
          <span className="field-error">{errors.description}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditMode ? 'Save Changes' : 'Add Task'}
        </button>
        {isEditMode && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
