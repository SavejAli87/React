import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-slate-700 p-2 flex justify-between px-16 items-center'> 
      <h1 className='text-2xl'>Em Service</h1>
      <div className='space-x-4 ml-4'>
      <a className='hover:text-blue-500' href="\">Home</a>
      <a className='hover:text-blue-500' href="\">About</a>
      <a className='hover:text-blue-500' href="\">Login</a>
      </div>
    </div>
  )
}

export default Navbar