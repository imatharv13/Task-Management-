import { useDispatch, useSelector } from "react-redux";
import { updateTaskStatus , deleteTask } from "../features/tasks/taskSlice";

const AllTasksPage = () => {
  const tasks = useSelector(state => state.tasks);
  const employees = useSelector(state => state.employees);
  const dispatch = useDispatch();

  const getEmployeeName = (id) =>
    employees.find(e => e.id === id)?.name || "Unknown";

  return (
    <div className="card p-3 shadow-sm">
      <h4>All Assigned Tasks</h4>

      {tasks.map(task => (
        <div key={task.id} className="border p-3 mb-3 rounded">
          <h6>{task.title}</h6>
          <p>Employee: {getEmployeeName(task.employeeId)}</p>
          <div className="d-flex gap-3">
          <button
            className={`btn ${
              task.status === "Completed"
                ? "btn-success"
                : "btn-primary"
            }`}
            disabled={task.status === "Completed"} // DISABLE 
            onClick={() =>
              dispatch(
                updateTaskStatus({
                  id: task.id,
                  status: "Completed",
                })
              )
            }
          >
            {task.status === "Completed"
              ? "Completed"
              : "In Process"}
          </button>
           <button
              className="btn btn-danger"
              onClick={() => dispatch(deleteTask(task.id))}
            >
              Delete
            </button>
            </div>
        </div>
      ))}
    </div>
  );
};

export default AllTasksPage;
