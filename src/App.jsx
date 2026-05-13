import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Cargar de LocalStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem('fabric_tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    setIsLoaded(true);
  }, []);

  // Guardar en LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('fabric_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // Agregar Tarea
  const addTask = (e) => {
    e.preventDefault();
    if (newTask.trim() === "") return; 

    const newTaskObject = {
      id: Date.now(),
      text: newTask,
      completed: false
    };

    setTasks([...tasks, newTaskObject]); 
    setNewTask(""); 
  };

  // Marcar/Desmarcar como completada
  const toggleComplete = (taskId) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        return { ...task, completed: !task.completed }; // Cambia de true a false o viceversa
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // Eliminar tarea
  const deleteTask = (taskId) => {
    const filteredTasks = tasks.filter(task => task.id !== taskId);
    setTasks(filteredTasks);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Gestor de Tareas</h1>
      
      <form onSubmit={addTask} style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="¿Qué necesitas hacer?" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={{ padding: '8px', width: '70%', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Agregar
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.length === 0 ? (
          <p style={{ color: '#666' }}>No hay tareas pendientes. ¡Añade una!</p>
        ) : (
          tasks.map((task) => (
            <li 
              key={task.id} 
              style={{ 
                padding: '10px', 
                borderBottom: '1px solid #ccc',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: task.completed ? '#f0fdf4' : '#fff' // Fondo verde claro si está completada
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {/* Checkbox para completar */}
                <input 
                  type="checkbox" 
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                  style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                />
                {/* Texto de la tarea */}
                <span style={{ 
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? '#6b7280' : '#000',
                  fontSize: '18px'
                }}>
                  {task.text}
                </span>
              </div>
              
              {/* Botón de eliminar */}
              <button 
                onClick={() => deleteTask(task.id)}
                style={{ 
                  padding: '6px 12px', 
                  backgroundColor: '#ef4444', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Eliminar
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;