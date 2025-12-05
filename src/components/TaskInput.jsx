 import React from 'react';
import registrar from '../imagenes/lista.png'
const TaskInput = ({ input, setInput, addTask }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="input-container">
      <input
        type="text"
        id="taskInput"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Agrega una nueva tarea..."
        autoComplete="off"
      />
      <button id="addBtn" onClick={addTask}>
       <img src={registrar} alt="registrar" style={{ width: '30px', height: '30px' }} /> Agregar
      </button>
    </div>
  );
};

export default TaskInput;