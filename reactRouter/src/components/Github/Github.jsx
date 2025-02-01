import React, { useEffect, useState } from 'react'

function Github() {
  const [data , setData] = useState([])
  useEffect(()=>{
    fetch('https://api.github.com/users/SavejAli87')
    .then(Response => Response.json())
    .then(data=>{
      console.log(data);
      setData(data)
    })
  },[])

  return (
    <div className='bg-gray-600 text-white text-3xl p-4 text-center m-4'>Github Followers : {data.followers}
    <img src={data.avater_url} alt='Git picture' width={300} />
    </div>
  )
}

export default Github