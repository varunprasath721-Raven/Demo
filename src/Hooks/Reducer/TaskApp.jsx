import React, { createContext, useReducer } from 'react';
import TaskList from './TaskList';
import taskReducer from './Reducer';

export const TaskContext = createContext();

const oldTask = [
  { id: 1, task: "Working" },
  { id: 2, task: "Playing" },
];

export default function TaskApp() {
  const [state, dispatch] = useReducer(taskReducer, oldTask);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      <div>
        <h1>Task Management App</h1>
        <TaskList />
      </div>
    </TaskContext.Provider>
  );
}
