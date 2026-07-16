import './App.css'
import Navbar from './components/Navbar'
import EmployeeList from './components/EmployeeList'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import EmployeeForm from './components/EmployeeForm';
import EmployeeDetails from './components/EmployeeDetails';
import UpdateEmployee from './components/UpdateEmployee';

function App() {

  return (
    <BrowserRouter>
      <div className='app-container bg-dark text-light'>
        <h1 className='app-title '>Employee Management System</h1>
        <Navbar />
        <Routes>
          <Route path='/' element={<EmployeeList />} />
          <Route path='/add-employee' element={<EmployeeForm />} />
          <Route path='/employees/:id' element={<EmployeeDetails />} />
          <Route path="/edit-employee/:id" element={<UpdateEmployee />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
