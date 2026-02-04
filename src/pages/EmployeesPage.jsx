import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

const EmployeesPage = () => {
  return (
    <div className="row">
      <div className="col-md-4">
        <EmployeeForm />
      </div>
      <div className="col-md-8">
        <EmployeeList />
      </div>
    </div>
  );
};

export default EmployeesPage;
