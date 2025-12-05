 import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, toggleTask, deleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>  No hay tareas aún</p>
        <small>Agrega una tarea para comenzar</small>
      </div>
    );
  }

  return (
    <ul id="taskList">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
};

export default TaskList;