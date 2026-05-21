import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Spinner from '../../components/Spinner';

export default function TaskMonitoring() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/admin/tasks');
      setTasks(res.data.tasks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/admin/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="admin-page">
      <h1 className="page-title">Task Monitoring</h1>
      <table className="data-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Creator</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id}>
              <td>{task.title}</td>
              <td>{task.createdBy?.name || 'N/A'}</td>
              <td>
                <span className={`badge badge-status ${task.status}`}>{task.status}</span>
              </td>
              <td>
                <span className={`badge badge-priority ${task.priority}`}>{task.priority}</span>
              </td>
              <td>{new Date(task.createdAt).toLocaleDateString()}</td>
              <td>
                <button
                  className="btn-sm btn-danger"
                  onClick={() => handleDelete(task._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {tasks.length === 0 && (
            <tr>
              <td colSpan="6" className="empty-cell">No tasks found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
