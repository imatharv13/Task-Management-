import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "../features/tasks/taskSlice";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [error, setError] = useState("");

  const employees = useSelector(state => state.employees);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !employeeId) {
      setError("All fields are required");
      return;
    }

    dispatch(
      addTask({
        id: Date.now(), // genrate a unique timestamp
        title,
        employeeId: Number(employeeId),
        status: "Todo",
      })
    );

    setTitle("");
    setEmployeeId("");
    setError("");
  };

  return (
    <div className="card p-3 shadow-sm mb-3">
      <h5>Add Task</h5>

      {error && <p className="text-danger">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="form-control mb-2"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
        >
          <option value="">Assign to employee</option>
          {employees.map(emp => (
            <option key={emp.id} value={emp.id}>
              {emp.name} - {emp.department}
            </option>
          ))}
        </select>

        <button className="btn btn-success w-100">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
