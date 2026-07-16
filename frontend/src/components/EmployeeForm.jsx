import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function () {
    const [employee, setEmployee] = useState({
          employeeCode: "",
          name: "",
          email: "",
          department: "",
          designation: "",
          salary: "",
          joiningDate: "",
          active: true

    });
    const [errors, setErrors] = useState({}); 
    const [errorMessage, setErrorMessage] = useState("");


    const navigate = useNavigate();

    const saveEmployee = (e)=> {
        e.preventDefault()
        axios.post("http://localhost:8089/employee", employee)
        .then((response)=>{
            console.log("Product Saved",response.data);
            setEmployee({
                employeeCode: "",
                name: "",
                email: "",
                department: "",
                designation: "",
                salary: "",
                joiningDate: "",
                active: true
            });
            setErrorMessage("");
            setErrors({});
            navigate("/");
        })
        .catch(error=>{
            console.log("Error while saving the product",error)
            if(error.response && error.response.status === 400){
              setErrors(error.response.data.map || {});
              setErrorMessage("");
            } else if(error.response && error.response.data.message){
              setErrorMessage(error.response.data.message);
              setErrors({});
            }else {
              setErrorMessage("Something went wrong while serving employee");
              setErrors({});
            }
        });
    }

    
    const handleChange = (e) => {
      const {name, value, type, checked} = e.target;
      setEmployee({
        ...employee,
        [name]:type === "checkbox" ? checked : value
      });
      setErrors({
        ...errors,
        [name]:""
      })

    }
    
  return (
    <div className="form-wrapper">
      <h2>Employee Form</h2>
      {errorMessage && <p className="error-message">  {errorMessage}</p>}
      <form onSubmit={saveEmployee}>
        <div className="form-group">
          <label>Employee Code</label>
          <input type="text" name="employeeCode" onChange={handleChange} placeholder="Enter Employee Code " value={employee.employeeCode} />
          {
            errors.employeeCode && (
              <p className="field-error">{errors.employeeCode}</p>
            )
          }
        </div>
        <div className="form-group">
          <label>Employee Name</label>
          <input type="text" name="name" onChange={handleChange} placeholder="Enter Name  " value={employee.name} />
          {
            errors.name && (
              <p className="field-error">{errors.name}</p>
            )
          }
        </div>
        <div className="form-group">
          <label>Empoyee Email </label>
          <input type="email" name="email" onChange={handleChange} placeholder="Enter Employee email " value={employee.email} />
          {
            errors.email && (
              <p className="field-error">{errors.email}</p>
            )
          }
        </div>
        <div className="form-group">
          <label>Employee department</label>
          <input type="text" name="department" onChange={handleChange} placeholder="Enter Employee department " value={employee.department} />
          {
            errors.department && (
              <p className="field-error">{errors.department}</p>
            )
          }
        </div>
        <div className="form-group">
          <label>Employee designation</label>
          <input type="text" name="designation" onChange={handleChange} placeholder="Enter Employee designation " value={employee.designation} />
          {
            errors.designation && (
              <p className="field-error">{errors.designation}</p>
            )
          }
        </div>
        <div className="form-group">
          <label>Employee salary</label>
          <input type="number" name="salary" onChange={handleChange} placeholder="Enter Employee salary " value={employee.salary} />
          {
            errors.salary && (
              <p className="field-error">{errors.salary}</p>
            )
          }
        </div>
        <div className="form-group">
          <label>Employee Joining Date</label>
          <input type="date" name="joiningDate" onChange={handleChange} placeholder="Enter Employee Joining Date " value={employee.joiningDate} />
          {
            errors.joiningDate && (
              <p className="field-error">{errors.joiningDate}</p>
            )
          }
        </div>
        <div className="form-group">
          <label>
          <input type="checkbox" checked={employee.active} name="active" onChange={handleChange}  value={employee.active} />
            Active Employee
          </label>
          {
            errors.active && (
              <p className="field-error">{errors.active}</p>
            )
          }
        </div>
        <button type="submit" className="save-btn">Submit</button>
      </form>
    </div>
  )
}
