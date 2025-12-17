import React, { useState } from 'react';

function TodoApp() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  const removeTask = (indexToRemove) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToRemove);
    setTasks(updatedTasks);
  };

  return (
    <div style={{ textAlign: 'center', padding: '30px' }}>
      <h1>📝 To-Do List</h1>
      <input
        type="text"
        value={task}
        placeholder="Enter a task"
        onChange={(e) => setTask(e.target.value)}
        
      />
      <button onClick={addTask} style={{ marginLeft: '10px' }}>
        Add
      </button>

      <ul style={{ listStyleType: 'none', padding: 0, marginTop: '20px' }}>
        {tasks.map((t, i) => (
          <li key={i} style={{ marginBottom: '10px' }}>
            {t}{' '}
            <button onClick={() => removeTask(i)} style={{ marginLeft: '10px' }}>
              ❌ Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
