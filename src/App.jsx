import { useState } from 'react';

function App() {
  // 1. Aquí guardaremos nuestras tareas (Estado)
  const [tasks, setTasks] = useState([]);
  
  // 2. Estado para el input de la nueva tarea
  const [newTask, setNewTask] = useState("");

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Gestor de Tareas</h1>
      
      {/* Formulario para agregar tareas */}
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="¿Qué necesitas hacer?" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={{ padding: '8px', width: '70%', marginRight: '10px' }}
        />
        <button style={{ padding: '8px 16px' }}>Agregar</button>
      </div>

      {/* Lista de tareas */}
      <ul>
        <li>Aquí irán las tareas...</li>
      </ul>
    </div>
  );
}

export default App;