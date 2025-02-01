import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import EmployeesService from '../service/AddEmployee.js';

const AddEmployee = () => {
  const [employee, setEmployee] = useState({
    id:'',
    name:'',
    phone:'',
    email:'',
  });

  const handleChange = (e) =>{
    const value = e.target.value;
    setEmployee({...employee, [e.target.name]: value})
  }

  const saveEmployee = (e) =>{
    e.preventDefault();
    EmployeesService.saveEmployee(employee)
    .then((Response) => {
      console.log(Response);
      navigate("/Hero")
    })
    .catch((error) => {
      console.log(error);
    })
    ;
  }

  const reset = (e) =>{
    e.preventDefault();
    setEmployee({
      id:'',
      name:'',
      phone:'',
      email:'', 
    });
  }

  const navigate = useNavigate();

  return (
    <div className='max-w-xl mx-40 bg-slate-800 my-20 rounded shadow py-4 px-8'>
      <div className='text-4xl tracking-wider font-bold text-center py-4 px-8'>
      <p>Add New 👨‍🦰 Employee</p>
      </div>
      <div className='mx-10 my-2'>
      <input
      type='text'
      name='name'
      value={employee.name}
      onChange={(e) => handleChange(e)}
      className='w-full py-2 my-4 text-slate-800' placeholder="Name" />
      <input
      type='number'
      value={employee.phone}
      name='phone'
      onChange={(e) => handleChange(e)}
      className='w-full py-2 my-4 text-slate-800' placeholder="Phone" />
      <input
      type='email'
      value={employee.email}
      name='email'
      onChange={(e) => handleChange(e)}
      className='w-full py-2 my-4 text-slate-800' placeholder="Email" />
      </div>
      <div className='flex my-4 space-x-4 px-20'>
      <button
       onClick={saveEmployee}
      className='bg-green-400 hover:bg-green-700 py-2 px-6 rounded'>Save</button>
      <button
      onClick={reset}
      className='bg-blue-400 hover:bg-blue-700 py-2 px-6 rounded'>Clear</button>
      <button
      onClick={()=> navigate("/")}
      className='bg-red-400 hover:bg-red-700 py-2 px-6 rounded'>Cancel</button>
      </div>
    </div>
  )
}

export default AddEmployee