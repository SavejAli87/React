import React from 'react'
import {useNavigate} from "react-router-dom"

const Hero = () => {
  const navigate = useNavigate();
  return(
  <div className='container mx-auto my-8'>
    <div>
      <button onClick={()=> navigate("/addEmployee")} className='bg-slate-600 hover:bg-blue-700 my-2 font-semibold px-20'>Add Employees ✉️</button>
    </div>
    <div>
      <table className='shadow'>
        <thead className='bg-slate-600'>
          <th className='px-6 py-3 uppercase tracking-wide'>Name</th>
          <th className='px-6 py-3 uppercase tracking-wide'>Phone no.</th>
          <th className='px-6 py-3 uppercase tracking-wide'>Email id</th>
          <th className='px-6 py-3 uppercase tracking-wide'>Action</th>
        </thead>
        <tbody className='cursor-pointer'>
          <tr className='hover:bg-white'>

            <td className='text-left px-6 py-4 whitespace-normal text-black'> savej ali</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'> 1234567</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'> saveja975@gmail.com</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'>
              <a> Edit 📝</a>
              <a> Delete 🗑️</a>
            </td>
          </tr>
          <tr className='hover:bg-white'>
            <td className='text-left px-6 py-4 whitespace-normal text-black'> savej ali</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'> 1234567</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'> saveja975@gmail.com</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'>
              <a> Edit 📝</a>
              <a> Delete 🗑️</a>
            </td>
          </tr>
          <tr className='hover:bg-white'>
            <td className='text-left px-6 py-4 whitespace-normal text-black'> savej ali</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'> 1234567</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'> saveja975@gmail.com</td>
            <td className='text-left px-6 py-4 whitespace-normal text-black'>
              <a> Edit 📝</a>
              <a> Delete 🗑️</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
)
}

export default Hero