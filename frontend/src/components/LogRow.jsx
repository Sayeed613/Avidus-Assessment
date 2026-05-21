export default function LogRow({ log }) {
  return (
    <tr>
      <td>{log.userId?.name || 'N/A'}</td>
      <td>{log.userId?.email || 'N/A'}</td>
      <td>
        <span className="badge badge-action">{log.action}</span>
      </td>
      <td>{log.details}</td>
      <td>{new Date(log.createdAt).toLocaleString()}</td>
    </tr>
  );
}
