import { NavLink } from "react-router-dom";

const Header = () => {
  
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <span className="navbar-brand">Employee Task Manager</span>

        <div>
          <NavLink className="text-white text-decoration-none fw-medium me-3" to="/">
            Employees
          </NavLink>
          <NavLink className="text-white text-decoration-none fw-medium me-3" to="/assign-task">
            Assign Task
          </NavLink>
          <NavLink className="text-white text-decoration-none fw-medium" to="/tasks">
            All Tasks
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Header;
