 import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  
 
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);
  
 
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="container">
      <Header />
      
      <div className="stats">
        {completedCount} de {totalCount} tareas completadas
      </div>

      <TaskInput
        input={input}
        setInput={setInput}
        addTask={addTask}
      />
      
      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />

      {totalCount > 0 && (
        <div className="summary">
          <div className="summary-item">
            <span className="summary-number">{totalCount}</span>
            <span className="summary-label">Total</span>
          </div>
          <div className="summary-item">
            <span className="summary-number">{completedCount}</span>
            <span className="summary-label">Completadas</span>
          </div>
          <div className="summary-item">
            <span className="summary-number">{totalCount - completedCount}</span>
            <span className="summary-label">Pendientes</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;