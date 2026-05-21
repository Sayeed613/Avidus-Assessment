import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import Spinner from '../components/Spinner';

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksRes, logsRes] = await Promise.all([
          api.get('/tasks'),
          api.get('/users/logs'),
        ]);
        setTasks(tasksRes.data.tasks);
        setLogs(logsRes.data.logs);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Spinner />;

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => t.status === 'pending').length;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'in-progress').length;

  return (
    <div className="dashboard">
      <h1 className="page-title">Welcome, {user?.name}</h1>

      <div className="metrics-grid">
        <div className="metric-card metric-total">
          <span className="metric-value">{totalTasks}</span>
          <span className="metric-label">Total Tasks</span>
        </div>
        <div className="metric-card metric-pending">
          <span className="metric-value">{pendingTasks}</span>
          <span className="metric-label">Pending</span>
        </div>
        <div className="metric-card metric-progress">
          <span className="metric-value">{inProgressTasks}</span>
          <span className="metric-label">In Progress</span>
        </div>
        <div className="metric-card metric-completed">
          <span className="metric-value">{completedTasks}</span>
          <span className="metric-label">Completed</span>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Recent Activity</h2>
        {logs.length === 0 ? (
          <p className="empty-state">No recent activity</p>
        ) : (
          <div className="activity-list">
            {logs.slice(0, 10).map((log) => (
              <div key={log._id} className="activity-item">
                <span className="activity-action">{log.action}</span>
                <span className="activity-detail">{log.details}</span>
                <span className="activity-time">
                  {new Date(log.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
