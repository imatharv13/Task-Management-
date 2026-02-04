import { useDispatch, useSelector } from "react-redux";
import { updateTaskStatus } from "../features/tasks/taskSlice";

const TaskList = () => {
  const tasks = useSelector(state => state.tasks);
  const employees = useSelector(state => state.employees);
  const dispatch = useDispatch();

  const getEmployeeName = (id) =>
    employees.find(emp => emp.id === id)?.name || "Unknown";

  return (
    <div className="card p-3 shadow-sm">
      <h5>Task List</h5>

      {tasks.map(task => (
        <div key={task.id} className="border p-2 mb-2 rounded">
          <strong>{task.title}</strong>
          <p>Assigned to: {getEmployeeName(task.employeeId)}</p>

          <select
            className="form-control"
            value={task.status}
            onChange={(e) =>
              dispatch(
                updateTaskStatus({
                  id: task.id,
                  status: e.target.value,
                })
              )
            }
          >
            <option value="progress">In Progress</option>
            <option value="finished">Finished</option>
          </select>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
