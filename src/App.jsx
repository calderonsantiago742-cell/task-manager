import { useState, useEffect } from 'react';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';

function App() {
  // 1. ESTADOS: Aquí guardamos la información mientras la app está encendida.
  // tasks: La lista completa de tareas.
  const [tasks, setTasks] = useState([]);
  // newTask: Lo que el usuario escribe en el cuadrito de texto.
  const [newTask, setNewTask] = useState("");
  // isLoaded: Un "seguro" para saber si ya cargamos lo guardado previamente.
  const [isLoaded, setIsLoaded] = useState(false);

  // 2. CARGAR DATOS AL INICIAR
  useEffect(() => {
    // Buscamos si hay algo guardado en la memoria del navegador (LocalStorage)
    const savedTasks = localStorage.getItem('fabric_tasks');
    // Si encontramos algo, lo convertimos de texto a un arreglo y lo guardamos en 'tasks'
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    // Avisamos que ya terminamos de cargar
    setIsLoaded(true);
  }, []); // El arreglo vacío [] significa: "Ejecuta esto SOLO UNA VEZ al abrir la app".

  // 3. GUARDAR DATOS AUTOMÁTICAMENTE
  useEffect(() => {
    // Solo guardamos si ya cargamos los datos iniciales (para no borrar lo que ya existía)
    if (isLoaded) {
      // Convertimos el arreglo 'tasks' a texto y lo guardamos en el navegador
      localStorage.setItem('fabric_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]); // Significa: "Ejecuta esto cada vez que la lista de tareas cambie".

  // 4. FUNCIÓN PARA AGREGAR TAREA
  const addTask = (e) => {
    e.preventDefault(); // Evita que la página se recargue al presionar Enter
    
    if (newTask.trim() === "") return; // Validación: Si el texto está vacío, cancela y no hace nada
    
    // Creamos la nueva tarea usando la hora exacta como ID para que no se repita
    const newTaskObject = { id: Date.now(), text: newTask, completed: false };
    
    // Agarramos las tareas que ya teníamos (...tasks) y le sumamos la nueva al final
    setTasks([...tasks, newTaskObject]); 
    // Vaciamos el cuadrito de texto para escribir otra cosa
    setNewTask(""); 
  };

  // 5. FUNCIÓN PARA MARCAR COMO COMPLETADA O PENDIENTE
  const toggleComplete = (taskId) => {
    // Recorremos la lista. Si el ID de la tarea coincide con el que le dimos clic, 
    // invertimos su estado (si era true pasa a false, y viceversa).
    setTasks(tasks.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task));
  };

  // 6. FUNCIÓN PARA ELIMINAR TAREA
  const deleteTask = (taskId) => {
    // Filtramos la lista: nos quedamos con TODAS las tareas EXCEPTO la que queremos borrar
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    // 7. LA INTERFAZ (Lo que se ve en pantalla)
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Task Manager</h1>
      
      {/* Llamamos al componente del formulario y le "prestamos" los datos y la función de agregar */}
      <TaskForm newTask={newTask} setNewTask={setNewTask} addTask={addTask} />
      
      {/* Llamamos al componente de la lista y le "prestamos" las tareas y las funciones de modificar/eliminar */}
      <TaskList tasks={tasks} toggleComplete={toggleComplete} deleteTask={deleteTask} />
    </div>
  );
}

export default App;