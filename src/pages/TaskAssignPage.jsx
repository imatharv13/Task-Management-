import TaskForm from "../components/TaskForm";
import { useSelector } from "react-redux";

const TaskAssignPage = () => {
  const tasks = useSelector(state => state.tasks);
  const employees = useSelector(state => state.employees);

  const recentTasks = tasks.slice(0, 4);

  const getEmployeeName = (id) =>
    employees.find(e => e.id === id)?.name || "Unknown";

  return (
    <div className="row">
      <div className="col-md-4">
        <TaskForm />
      </div>

      <div className="col-md-8">
        <div className="card p-3 shadow-sm">
          <h5>Recent Tasks</h5>

          {recentTasks.map(task => (
            <div key={task.id} className="border p-2 mb-2 rounded">
              <strong>{task.title}</strong>
              <p>Status: {task.status}</p>
              <p>Employee:{" "}<strong>{getEmployeeName(task.employeeId)}</strong></p>
              </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskAssignPage;
