 import React from 'react';
import Eliminar from '../imagenes/eliminar.png'
const TaskItem = ({ task, toggleTask, deleteTask }) => {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />
      <span className="task-text">{task.text}</span>
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
         <img src={Eliminar} alt="registrar" style={{ width: '30px', height: '30px' }} /> Eliminar
      </button>
    </li>
  );
};

export default TaskItem;