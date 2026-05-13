export function TaskForm({ newTask, setNewTask, addTask }) {
  return (
    <form onSubmit={addTask} style={{ marginBottom: '20px' }}>
      <input 
        type="text" 
        placeholder="What do you need to do?" 
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        style={{ padding: '8px', width: '70%', marginRight: '10px' }}
      />
      <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Add Task
      </button>
    </form>
  );
}