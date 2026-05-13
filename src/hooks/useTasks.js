import { useState, useEffect } from 'react';

export function useTasks() { // Este es nuestro Custom Hook que maneja toda la lógica de tareas
  const [tasks, setTasks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Estado para saber qué filtro estamos aplicando
  const [filter, setFilter] = useState('all'); // 'all', 'pending', 'completed'

  // Cargar de LocalStorage al iniciar la aplicación
  useEffect(() => {
    const savedTasks = localStorage.getItem('fabric_tasks');
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    setIsLoaded(true);
  }, []);

  // Guardar en LocalStorage cada vez que cambian las tareas, pero solo después de haber cargado la información inicial
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('fabric_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // Funciones principales para manejar las tareas, que luego serán usadas por la interfaz
  const addTask = (text) => {
    if (text.trim() === "") return;
    const newTaskObject = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTaskObject]);
  };

  const toggleComplete = (taskId) => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  // Lógica derivada para filtrar las tareas antes de enviarlas a la interfaz
  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // Si es 'all', regresamos todas
  });

  // Exporta lo que la interfaz necesita usar y no más, manteniendo la lógica oculta dentro del hook
  return {
    tasks: filteredTasks, // En lugar de exportar todas las tareas, exportamos solo las filtradas
    addTask,
    toggleComplete,
    deleteTask,
    clearCompleted, // Función para limpiar tareas completadas
    filter,
    setFilter,
    totalCompleted: tasks.filter(task => task.completed).length, // Información adicional que puede ser útil para la interfaz
  };
}