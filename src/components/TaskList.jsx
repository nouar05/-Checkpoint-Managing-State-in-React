import React from 'react';
import TaskItem from './TaskItem.jsx';
import './TaskList.css';

/**
 * TaskList
 *
 * Renders the filter tabs (All / Active / Completed) and the resulting
 * list of TaskItem components. Filtering logic itself lives here so
 * App only needs to pass the full task array and the current filter.
 *
 * Props:
 *   - tasks: full array of task objects
 *   - filter: 'all' | 'active' | 'completed'
 *   - onFilterChange(filter)
 *   - onToggleComplete(id)
 *   - onEdit(task)
 *   - onDelete(id)
 */
function TaskList({ tasks, filter, onFilterChange, onToggleComplete, onEdit, onDelete }) {
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="task-list-wrapper">
      <div className="task-filters">
        {['all', 'active', 'completed'].map((option) => (
          <button
            key={option}
            type="button"
            className={`filter-btn ${filter === option ? 'filter-btn-active' : ''}`}
            onClick={() => onFilterChange(option)}
          >
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </button>
        ))}
        <span className="task-count">{activeCount} task(s) left</span>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty-state">
          {filter === 'all'
            ? 'No tasks yet. Add one above!'
            : `No ${filter} tasks.`}
        </p>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
