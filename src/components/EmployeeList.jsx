import { useSelector } from "react-redux";

const EmployeeList = () => {
  const employees = useSelector(state => state.employees);

  return (
    <div className="card p-3 shadow-sm">
      <h5>Employee List</h5>

      <ul className="list-group">
        {employees.map(emp => (
          <li key={emp.id} className="list-group-item">
            {emp.name} — {emp.department}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmployeeList;
