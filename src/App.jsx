import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import EmployeesPage from "./pages/EmployeesPage";
import TaskAssignPage from "./pages/TaskAssignPage";
import AllTasksPage from "./pages/AllTasksPage";


const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<EmployeesPage />} />
          <Route path="/assign-task" element={<TaskAssignPage />} />
          <Route path="/tasks" element={<AllTasksPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
