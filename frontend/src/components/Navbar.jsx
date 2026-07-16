import React from 'react'
import {Link} from "react-router-dom";
import SearchEmployee from './SearchEmployee';

export default function Navbar() {
  return (
    <div className='nav'>
        <Link to='/' > Employee List</Link>
        <Link to='/add-employee' > Emplyoee Form</Link>
    </div>
  )
}
