export function TaskItem({ task, toggleComplete, deleteTask }) {
  return (
    <li style={{ 
      padding: '12px 16px', 
      marginBottom: '8px',
      border: '1px solid #eaeaea',
      borderRadius: '8px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: task.completed ? '#f9fafb' : '#ffffff',
      transition: 'all 0.2s ease-in-out'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <input 
          type="checkbox" 
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          style={{ cursor: 'pointer', width: '18px', height: '18px', accentColor: '#3b82f6' }}
        />
        <span style={{ 
          textDecoration: task.completed ? 'line-through' : 'none',
          color: task.completed ? '#9ca3af' : '#1f2937',
          fontSize: '16px',
          fontWeight: '500'
        }}>
          {task.text}
        </span>
      </div>
      
      {/* Botón de eliminar */}
      <button 
        onClick={() => deleteTask(task.id)}
        title="Eliminar tarea"
        style={{ 
          padding: '6px', 
          backgroundColor: 'transparent', 
          border: 'none', 
          cursor: 'pointer', 
          fontSize: '18px',
          opacity: '0.6'
        }}
        onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
        onMouseOut={(e) => e.currentTarget.style.opacity = '0.6'}
      >
        🗑️
      </button>
    </li>
  );
}