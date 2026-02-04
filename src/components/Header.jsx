import { NavLink } from "react-router-dom";

const Header = () => {
  
  return (
    <nav className="navbar  bg-info">
      <div className="container">
        <span className="navbar-brand fw-medium">Employee Task Manager</span>

        <div>
          <NavLink className="text-black text-decoration-none fw-medium me-3" to="/">
            Employees
          </NavLink>
          <NavLink className="text-black text-decoration-none fw-medium me-3" to="/assign-task">
            Assign Task
          </NavLink>
          <NavLink className="text-black text-decoration-none fw-medium" to="/tasks">
            All Tasks
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Header;
