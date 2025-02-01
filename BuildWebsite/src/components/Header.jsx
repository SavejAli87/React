import React, { useState } from 'react';
import {AiOutlineMenu} from "react-icons/ai";
import {AiOutlineClose} from "react-icons/ai";

const Header = () => {
  const [ toggle, setToggle]= useState(false);
  return (
    <div className='bg-[#2699fb] p-4'>
    <div className='max-w-[1240px] py-[12px] flex justify-between items-center mx-auto'>
      <div className='text-3xl font-bold'>
        Bindass
      </div>
        { toggle ? 
      <AiOutlineClose onClick={() =>setToggle(!toggle)}  className='text-white text-2xl md:hidden block'/>
          :
       <AiOutlineMenu onClick={() =>setToggle(!toggle)}  className='text-white text-2xl md:hidden block' /> 
        } 
      <ul className='hidden md:flex text-white gap-10 cursor-pointer'>
        <li className=' hover:text-black'>Home</li>
        <li className=' hover:text-black'>Company</li>
        <li className=' hover:text-black'>Resources</li>
        <li className=' hover:text-black'>About</li>
        <li className=' hover:text-black'>Contact</li>
      </ul>
      {/* Responsive menu  */}
        <ul className= {`duration-300 md:hidden w-full h-screen text-white fixed bg-black top-[92px] ${toggle ? 'left-[0]' : 'left-[-100%]' }`}> 
        <li className=' hover:text-white p-3'>Home</li>
        <li className=' hover:text-white p-3'>Company</li>
        <li className=' hover:text-white p-3'>Resources</li>
        <li className=' hover:text-white p-3'>About</li>
        <li className=' hover:text-white p-3'>Contact</li>
      </ul>
    </div>

    </div>
  )
}

export default Header;