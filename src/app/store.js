import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "../features/employee/employeeSlice.js";
import taskReducer from "../features/tasks/taskSlice.js";


export const store = configureStore({
  reducer: {
    employees: employeeReducer,
    tasks: taskReducer,
  },
});
