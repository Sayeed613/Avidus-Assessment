export default function TaskCard({ task, onEdit, onDelete }) {
  const statusColors = {
    pending: '#f0ad4e',
    'in-progress': '#5bc0de',
    completed: '#5cb85c',
  };

  const priorityColors = {
    low: '#5cb85c',
    medium: '#f0ad4e',
    high: '#d9534f',
  };

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3 className="task-card-title">{task.title}</h3>
        <div className="task-card-badges">
          <span
            className="badge badge-status"
            style={{ background: statusColors[task.status] }}
          >
            {task.status}
          </span>
          <span
            className="badge badge-priority"
            style={{ background: priorityColors[task.priority] }}
          >
            {task.priority}
          </span>
        </div>
      </div>
      {task.description && (
        <p className="task-card-desc">{task.description}</p>
      )}
      <div className="task-card-footer">
        <span className="task-card-date">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
        <div className="task-card-actions">
          <button className="btn-sm btn-edit" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="btn-sm btn-delete" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
