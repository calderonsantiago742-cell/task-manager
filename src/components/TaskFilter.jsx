export function TaskFilter({ filter, setFilter }) {
  // Función para cambiar el color del botón activo
  const buttonStyle = (currentFilter) => ({
    padding: '6px 12px',
    marginRight: '8px',
    cursor: 'pointer',
    border: '1px solid #ccc',
    borderRadius: '4px',
    backgroundColor: filter === currentFilter ? '#3b82f6' : '#f9fafb', 
    color: filter === currentFilter ? '#fff' : '#000',
    fontWeight: filter === currentFilter ? 'bold' : 'normal',
  });

  return (
    <div style={{ marginBottom: '20px' }}>
      <button onClick={() => setFilter('all')} style={buttonStyle('all')}>
        All
      </button>
      <button onClick={() => setFilter('pending')} style={buttonStyle('pending')}>
        Pending
      </button>
      <button onClick={() => setFilter('completed')} style={buttonStyle('completed')}>
        Completed
      </button>
    </div>
  );
}