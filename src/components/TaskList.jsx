import { TaskItem } from './TaskItem';

export function TaskList({ tasks, toggleComplete, deleteTask }) {
  if (tasks.length === 0) {
    return (
      <p style={{ color: '#9ca3af', textAlign: 'center', margin: '30px 0', fontSize: '16px' }}>
        No tasks to show. Add a new task above!
      </p>
    );
  }

  return (
    <ul style={{ 
      listStyle: 'none', 
      padding: '0 5px 0 0', 
      margin: 0,
      maxHeight: '350px', 
      overflowY: 'auto'   // Activa el scroll vertical automático
    }}>
      {tasks.map((task) => (
        <TaskItem 
          key={task.id} 
          task={task} 
          toggleComplete={toggleComplete} 
          deleteTask={deleteTask} 
        />
      ))}
    </ul>
  );
}