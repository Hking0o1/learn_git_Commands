import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

export default function EmployeeDetails() {
    const [employee, setEmployee] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(()=>{
        axios.get("http://localhost:8089/employee/"+id)
        .then(response=>{
            console.log(response.data);
            setEmployee(response.data);
            setErrorMessage("");
        })
        .catch(err=>{
            console.error("Error while fetching employee", err)
            if(err.response && err.response.data.message){
                setErrorMessage(err.response.data.message);
            } else{
                setErrorMessage("something went wrong while fetching the employee");
            }
        })
    },[id])

   
    return (
        <div className="container mt-4">
                <div className="card bg-dark text-light">
                    <div className="card-header d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">Employee Details</h5>
                    </div>
                    <div className="card-body">
                        {errorMessage && <div className='alert alert-danger'>{errorMessage}</div>}

                        {employee && (
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item bg-dark text-light"><strong>ID:</strong> {employee.id}</li>
                                <li className="list-group-item bg-dark text-light"><strong>Employee Code:</strong> {employee.employeeCode}</li>
                                <li className="list-group-item bg-dark text-light"><strong>Name:</strong> {employee.name}</li>
                                <li className="list-group-item bg-dark text-light"><strong>Email:</strong> {employee.email}</li>
                                <li className="list-group-item bg-dark text-light"><strong>Department:</strong> {employee.department}</li>
                                <li className="list-group-item bg-dark text-light"><strong>Designation:</strong> {employee.designation}</li>
                                <li className="list-group-item bg-dark text-light"><strong>Salary:</strong> {employee.salary}</li>
                                <li className="list-group-item bg-dark text-light"><strong>Joining Date:</strong> {employee.joiningDate}</li>
                                <li className="list-group-item bg-dark text-light"><strong>Status:</strong> {employee.active ? "Active" : "Inactive"}</li>
                            </ul>
                        )}
                    </div>
                </div>
        </div>
    )
}
