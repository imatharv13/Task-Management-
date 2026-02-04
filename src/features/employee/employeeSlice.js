import { createSlice } from "@reduxjs/toolkit";
import employeesData from "../../data/employees.json";

const storedEmployees = JSON.parse(localStorage.getItem("employees"));

const initialState = storedEmployees || employeesData;

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    addEmployee: (state, action) => {
      state.push(action.payload);
      localStorage.setItem("employees", JSON.stringify(state)); // update value stored in ls 
    },
  },
});

export const { addEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;
