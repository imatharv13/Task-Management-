import { createSlice } from "@reduxjs/toolkit";
import tasksData from "../../data/tasks.json";

const storedTasks = JSON.parse(localStorage.getItem("tasks"));

const initialState = storedTasks || tasksData;

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.push(action.payload);
      localStorage.setItem("tasks", JSON.stringify(state));
    },
    addTask: (state, action) => {
      state.push(action.payload);
      localStorage.setItem("tasks", JSON.stringify(state));
    },
  deleteTask: (state, action) => {
    const updatedTasks = state.filter(
    task => task.id !== action.payload
  );
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    return updatedTasks;
},

    updateTaskStatus: (state, action) => {
      const { id, status } = action.payload;
      const task = state.find(t => t.id === id);
      if (task) task.status = status;
      localStorage.setItem("tasks", JSON.stringify(state));
    },
  },
});

export const { addTask, updateTaskStatus , deleteTask } = taskSlice.actions;
export default taskSlice.reducer;
