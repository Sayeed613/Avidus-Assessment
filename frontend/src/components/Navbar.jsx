import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/dashboard">TaskManager</Link>
      </div>
      <div className="navbar-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/tasks">My Tasks</Link>
        {isAdmin() && (
          <div className="navbar-dropdown">
            <span className="dropdown-trigger">Admin</span>
            <div className="dropdown-menu">
              <Link to="/admin/users">Users</Link>
              <Link to="/admin/tasks">Tasks</Link>
              <Link to="/admin/logs">Activity Logs</Link>
            </div>
          </div>
        )}
      </div>
      <div className="navbar-right">
        <span className="navbar-user">{user?.name}</span>
        <button className="btn-logout" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
