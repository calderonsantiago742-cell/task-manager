export function TaskItem({ task, toggleComplete, deleteTask }) {
  return (
    <li style={{ 
      padding: '10px', 
      borderBottom: '1px solid #ccc',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: task.completed ? '#f0fdf4' : '#fff'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input 
          type="checkbox" 
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          style={{ cursor: 'pointer', width: '18px', height: '18px' }}
        />
        <span style={{ 
          textDecoration: task.completed ? 'line-through' : 'none',
          color: task.completed ? '#6b7280' : '#000',
          fontSize: '18px'
        }}>
          {task.text}
        </span>
      </div>
      
      <button 
        onClick={() => deleteTask(task.id)}
        style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        Delete
      </button>
    </li>
  );
}