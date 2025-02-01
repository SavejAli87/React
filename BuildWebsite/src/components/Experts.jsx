import React from 'react';
import laptop from "../assets/laptop.jpg"
const Experts = () => {
  return (
    <div className='max-w-[1080px] mx-auto my-10 p-2 md:grid grid-cols-2'>
      <div className='col-span-1 md:w-[80%] text-center'>
      <img src={laptop} alt="" className='inline-block'/>
      </div>
      <div className='col-span-1 flex flex-col justify-center'>
       <h1 className='text-[#00df9a] font-bold my-2'>LEARN FROM EXPERTS</h1>
       <p className='my-2 text-justify'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit molestiae veritatis mollitia libero quos ullam sint, eveniet esse! Nesciunt repudiandae, labore nisi fuga illo delectus.
       </p>
       <button className='bg-black text-white p-3 rounded w-[30%]'>Get started</button>
      </div>
    </div>
  )
}

export default Experts