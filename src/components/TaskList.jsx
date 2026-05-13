import { TaskItem } from './TaskItem';

export function TaskList({ tasks, toggleComplete, deleteTask }) {
  if (tasks.length === 0) {
    return <p style={{ color: '#666' }}>There are no pending tasks. Add one!</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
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