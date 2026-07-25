import './App.css';
import Navbar from "./components/Navbar";
import SearchBar from './components/SearchBar';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import { useEffect, useState } from 'react';
// importing from services
import {
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee
} from "./services/EmployeeService"

function App() {
  // Assigning the constants
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [searchText, setSearchText] = useState("");

  const loadEmployees = async () => {
    try {
      const response = await getAllEmployees();
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    loadEmployees();
  }, []);

  // Saving an Employee
  const saveEmployee = async (employee) => {
    try {
      if (employee._id) {
        await updateEmployee(employee);
      }
      else {
        await addEmployee(employee);
      }
      loadEmployees();
      setSelectedEmployee(null);
    }
    catch (error) {
      console.log(error);
    }
  };

  //Deleting Employee
  const removeEmployee = async (id) => {
    if (window.confirm("Delete this Employee?")) {
      await deleteEmployee(id);
      loadEmployees();
    }
  };

  //Filtering Employees
  const filterEmployees = employees.filter(employee =>
    employee.FIRST_NAME
      .toLowerCase()
      .includes(searchText.toLocaleLowerCase())

    ||
    employee.LAST_NAME
      .toLowerCase()
      .includes(searchText.toLowerCase)
    ||
    employee.EMPLOYEE_ID
      .toString()
      .includes(searchText)
  );

  return (
    <div className='container'>
      <Navbar />
      <h2 className='nt-4'>
        Employee Management System
      </h2>
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
      />
      <EmployeeForm
        selectedEmployee={selectedEmployee}
        saveEmployee={saveEmployee}
      />
      <EmployeeList
        employees={filterEmployees}
        editEmployee={setSelectedEmployee}
        deleteEmployee={removeEmployee}
      />
    </div>)

};


//

export default App;
