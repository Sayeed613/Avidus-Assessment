export default function UserRow({ user, onToggleStatus, onDelete }) {
  return (
    <tr>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>
        <span className={`badge badge-role ${user.role}`}>{user.role}</span>
      </td>
      <td>
        <span className={`badge badge-status ${user.status}`}>{user.status}</span>
      </td>
      <td>{user.taskCount}</td>
      <td>
        <button
          className={`btn-sm ${user.status === 'active' ? 'btn-warn' : 'btn-success'}`}
          onClick={() => onToggleStatus(user._id)}
        >
          {user.status === 'active' ? 'Deactivate' : 'Activate'}
        </button>
        <button
          className="btn-sm btn-danger"
          onClick={() => onDelete(user._id)}
          style={{ marginLeft: 8 }}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
