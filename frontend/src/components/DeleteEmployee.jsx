import axios from "axios";
import { useEffect, useState } from "react"

export default function DeleteEmployee({employeeId, getAllEmployee}) {
    const [errorMessage, setErrorMessage] = useState("");
   
    const deleteEmployee =  () => {
            
            axios.delete("http://localhost:8089/employee/"+employeeId)
            .then(()=> {
                console.log("Employee Suceessfully Deleted")

                getAllEmployee();
                setErrorMessage("");
            })
            .catch ((error) => {
            console.error("Error deleting employee:", error);
            if (error.response && error.response.data.message) {
                setErrorMessage(error.response.data.message);
            } else {
                setErrorMessage("Something went wrong while deleting the employee");
            }
        })
    };
  return (
    <div>
        <button onClick={deleteEmployee} className='btn btn-sm btn-outline-danger'>Delete</button>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
  )
}
