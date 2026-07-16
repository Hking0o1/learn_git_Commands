import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Link } from 'react-router-dom';
import DeleteEmployee from './DeleteEmployee';
import SearchEmployee from './SearchEmployee';

export default function EmployeeList() {

   const [employees, setEmployees] = useState([]);
   const [searchTerm, setSearchTerm] = useState("");
   const [error, setError] = useState("");
   
  const getAllEmployee = () => {
    axios.get("http://localhost:8089/employee")
    .then((response)=>{
        console.log("employees fetched are", response.data);
        setEmployees(response.data);
        setError("");
    })
    .catch((error)=> {
        console.log("Error fetching Emplyees", error);
        if(error.response && error.response.data.message){
            setError(error.response.data.message);
        } else {
            setError("Something went wrong while fetching")
        }
    })
  }



  useEffect(()=>{
    getAllEmployee();
  },[]);

  const filteredEmployees = employees.filter((emp) => {
    const search = searchTerm.toLowerCase();
    return (
      String(emp.id).toLowerCase().includes(search) ||
      String(emp.employeeCode).toLowerCase().includes(search) ||
      String(emp.name).toLowerCase().includes(search) ||
      String(emp.email).toLowerCase().includes(search) ||
      String(emp.department).toLowerCase().includes(search) ||
      String(emp.designation).toLowerCase().includes(search) ||
      String(emp.salary).toLowerCase().includes(search) ||
      String(emp.joiningDate).toLowerCase().includes(search) ||
      (emp.active ? "active" : "inactive").includes(search)
    );
  });

  return (
    <div className='list-section bg-dark'>
      <h2>EmployeeList</h2>
      <SearchEmployee value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      {error && (
        <p className='error-message'>{error}</p>
      )}
      {filteredEmployees.length === 0 ? (
        <p> No Employee Available</p>
      ): (
        <div className="table-wrapper">
          <table className='employee-table table-bordered table-striped table-hover '  >
            <thead>
              <tr>
                <th>ID</th>
                <th>Code</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Joining Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {
                filteredEmployees.map((emp)=>(
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.employeeCode}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.department}</td>
                    <td>{emp.designation}</td>
                    <td>{emp.salary}</td>
                    <td>{emp.joiningDate}</td>
                    <td>{emp.active ? "Active" : "Inactive"}</td>
                    <td>
                      <div className='btn-group' role='button'>
                        <Link to={"/employees/"+emp.id} className='btn btn-sm btn-outline-info'>View</Link>
                        <Link to={"/edit-employee/"+emp.id} className='btn btn-sm btn-outline-info'>Edit</Link> 
                        <DeleteEmployee employeeId={emp.id} getAllEmployee={getAllEmployee} />
                      </div>
                    </td>
                  </tr>

                ))
              }
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
