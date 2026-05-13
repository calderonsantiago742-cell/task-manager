import { useState } from 'react';
import { useTasks } from './hooks/useTasks';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { TaskFilter } from './components/TaskFilter';

function App() {
  // Usamos nuestro Custom Hook para manejar toda la lógica de tareas
  const { tasks, addTask, toggleComplete, deleteTask, clearCompleted, filter, setFilter, totalCompleted } = useTasks();
  
  // Estado local para el nuevo texto de tarea, que se pasa al TaskForm
  const [newTask, setNewTask] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    addTask(newTask); // Llamamos a la función del hook para agregar la tarea
    setNewTask(""); // Limpiamos el input después de agregar la tarea
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#9c9c9c', padding: '40px 20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      
      {/* La "Tarjeta" principal blanca */}
      <div style={{ 
        maxWidth: '500px', 
        margin: '0 auto', 
        backgroundColor: '#ffffff', 
        padding: '30px', 
        borderRadius: '16px', 
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' 
      }}>
        <h1 style={{ textAlign: 'center', color: '#1f2937', marginBottom: '24px', fontSize: '28px' }}>
          Task Manager
        </h1>
        
        <TaskForm newTask={newTask} setNewTask={setNewTask} addTask={handleAddTask} />
        <TaskFilter filter={filter} setFilter={setFilter} />
        <TaskList tasks={tasks} toggleComplete={toggleComplete} deleteTask={deleteTask} />

        {/* Mostrar botón de limpiar solo si hay tareas completadas */}
        {totalCompleted > 0 && (
          <div style={{ marginTop: '20px', textAlign: 'center', borderTop: '1px solid #eaeaea', paddingTop: '15px' }}>
            <button 
              onClick={clearCompleted}
              style={{
                backgroundColor: 'transparent',
                color: '#ef4444',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600'
              }}
              onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'}
              onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}
            >
              Delete Completed Tasks ({totalCompleted})
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;