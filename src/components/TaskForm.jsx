export function TaskForm({ newTask, setNewTask, addTask }) {
  return (
    <form onSubmit={addTask} style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
      <input 
        type="text" 
        placeholder="What do you need to do?" 
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        style={{ 
          flex: '1', 
          padding: '12px 16px', 
          border: '1px solid #eaeaea', 
          borderRadius: '8px',
          fontSize: '16px',
          color: '#1f2937',
          outline: 'none'
        }}
      />
      <button 
        type="submit" 
        style={{ 
          padding: '12px 20px', 
          backgroundColor: '#3b82f6', 
          color: 'white', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: 'pointer',
          fontWeight: '600',
          fontSize: '16px',
          transition: 'background-color 0.2s'
        }}
        // Efecto hover para que oscurezca un poco al pasar el mouse
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
      >
        Add
      </button>
    </form>
  );
}