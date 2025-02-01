import React from 'react';
import {ReactTyped} from 'react-typed';

const Banner = () => {
  return (
    <div className='bg-[#2699fb] w-full py-[50px]'>
       <div className='max-w-[1080px] mx-auto text-center font-bold py-[100px]'>
        <div className='text-3xl md:text-3xl md:p-[24px]'>
          Learn with us
        </div>
        <h2 className='text-white text-5xl md:text-[60px] '>Grow with us.</h2>
        <div className='text-[20px] md:text-[50px] text-white md:p-[24px]'>
           Learn
             < ReactTyped
          className="pl-3"
          strings = {['Web Development','Digital Marketing', 'Ethicla Hacking']}
           typeSpeed={100}
           backSpeed={50}
           loop = {true}
           />  
        </div>
        <button className='bg-black text-white p-3 rounded'>Get started</button>
       </div>
    </div>
  )
}

export default Banner