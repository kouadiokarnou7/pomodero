import { useState } from 'react';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Tâches à faire', completed: false },
    { id: '2', text: 'Tâches complétées', completed: true },
    { id: '3', text: 'Tâches quotidien', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    const newTask: Task = {
      id: crypto.randomUUID(),
      text: inputValue.trim(),
      completed: false
    };
    
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h3 className="card-title">Tâches à faire</h3>
      
      <ul className="task-list" style={{ flex: 1, overflowY: 'auto' }}>
        {tasks.map(task => (
          <li key={task.id} className="task-item">
            <input 
              type="checkbox" 
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              style={{ accentColor: 'var(--primary-blue)', width: '18px', height: '18px' }}
            />
            <span style={{ 
              flex: 1, 
              color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
              textDecoration: task.completed ? 'line-through' : 'none',
              fontSize: '0.875rem'
            }}>
              {task.text}
            </span>
            <button style={{ 
              background: 'var(--coral)', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              width: '24px', 
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="1"></circle>
                <circle cx="19" cy="12" r="1"></circle>
                <circle cx="5" cy="12" r="1"></circle>
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={addTask} style={{ marginTop: '1rem', width: '100%' }}>
        <input 
          type="text" 
          placeholder="Nouvelle tâche..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}
        />
        <button type="submit" className="btn-coral">Tâches à faire</button>
      </form>
    </div>
  );
}
