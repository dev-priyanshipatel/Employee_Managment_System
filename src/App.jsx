import React, { useEffect, useState } from 'react'
import Form from './components/Form'
import DisplayTable from './components/DisplayTable'
import Functionality from './components/Functionality';
import { toast, ToastContainer } from 'react-toastify';

const App = () => {
  const [employees, setEmployees] = useState(() => {
    let data = JSON.parse(localStorage.getItem("employees")) || [];
    return data;
  });

  const [editEmployee, setEditEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [salarySort, setSalarySort] = useState("");

  const processedEmployees = [...employees]

    .filter((emp) => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();

      return (
        emp.name.toLowerCase().includes(term) ||
        emp.email.toLowerCase().includes(term) ||
        emp.phone.includes(term)
      );
    })

    .filter((emp) => {
      if (!selectedDepartment) return true;
      return emp.department === selectedDepartment;
    })

    .sort((a, b) =>  {
      if(salarySort === "asc"){
        return Number(a.salary) - Number(b.salary);
      }
      if(salarySort === "desc"){
        return Number(b.salary) - Number(a.salary);
      }
      return 0;
    } )

  const addEmployee = (emp) => {
    setEmployees([...employees, emp])
    toast.success("Employee Added Successfully....")
  }

  const updateEmployee = (id) => {
    const employee = employees.find((emp) => {
      return emp.id === id;
    })
    setEditEmployee(employee);
  }

  const updateEmployeeData = (data) => {
    const updatedData = employees.map((emp) => {
      if(emp.id === data.id) return data;
      else return emp;
    })

    setEmployees(updatedData);
    setEditEmployee(null);
    toast.success("Employee Updated Successfully....");
  }


  const deleteEmployee = (id) => {
      const isConfirmed = window.confirm("Are you sure that you want to delete Employee ?");
      if(!isConfirmed) return;
      
     const newEmployees = employees.filter((emp) => {
        return emp.id !== id;
     })
     setEmployees(newEmployees)
     toast.error("Employee Deleted Successfully....");
  }

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  },[employees])
  
  return (
    <div className="bg-zinc-800 min-h-screen p-10 sm:p-6 lg:p-10">
      <h1 className="text-center mb-10 text-3xl text-white font-semibold">
        Employee Managment System
      </h1>
      <Form addEmployee={addEmployee} editEmployee={editEmployee} updateEmployeeData={updateEmployeeData} />
      <Functionality searchTerm={searchTerm} setSearchTerm={setSearchTerm} selectedDepartment={selectedDepartment} setSelectedDepartment={setSelectedDepartment} salarySort={salarySort} setSalarySort={setSalarySort} />
      <DisplayTable employees={processedEmployees} deleteEmployee={deleteEmployee} updateEmployee={updateEmployee}  />
      <ToastContainer />
    </div>
  );
}

export default App