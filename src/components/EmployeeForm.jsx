import { useState } from "react";
import { useDispatch } from "react-redux";
import { addEmployee } from "../features/employee/employeeSlice";

const EmployeeForm = () => {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !department) {
      setError("All fields are required");
      return;
    }

    dispatch(
      addEmployee({
        id: Date.now(),
        name,
        department,
      })
    );

    setName("");
    setDepartment("");
    setError("");
  };

  return (
    <div className="card p-3 shadow-sm mb-3">
      <h5>Add Employee</h5>

      {error && <p className="text-danger">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button className="btn btn-primary w-100">
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
