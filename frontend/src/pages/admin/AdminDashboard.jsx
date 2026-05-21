import { useState, useEffect } from 'react';
import api from '../../api/axios';
import Spinner from '../../components/Spinner';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, logsRes] = await Promise.all([
          api.get('/admin/stats'),
          api.get('/admin/logs'),
        ]);
        setStats(statsRes.data);
        setLogs(logsRes.data.logs.slice(0, 10));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Spinner />;
  if (!stats) return <p>Failed to load stats</p>;

  return (
    <div className="admin-dashboard">
      <h1 className="page-title">Admin Dashboard</h1>

      <div className="metrics-grid">
        <div className="metric-card metric-total">
          <span className="metric-value">{stats.totalUsers}</span>
          <span className="metric-label">Total Users</span>
        </div>
        <div className="metric-card metric-total">
          <span className="metric-value">{stats.totalTasks}</span>
          <span className="metric-label">Total Tasks</span>
        </div>
        <div className="metric-card metric-completed">
          <span className="metric-value">{stats.completedTasks}</span>
          <span className="metric-label">Completed Tasks</span>
        </div>
        <div className="metric-card metric-pending">
          <span className="metric-value">{stats.pendingTasks}</span>
          <span className="metric-label">Pending Tasks</span>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Recent Activity Logs</h2>
        {logs.length === 0 ? (
          <p className="empty-state">No logs yet</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Action</th>
                <th>Details</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log._id}>
                  <td>{log.userId?.name || 'N/A'}</td>
                  <td><span className="badge badge-action">{log.action}</span></td>
                  <td>{log.details}</td>
                  <td>{new Date(log.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
