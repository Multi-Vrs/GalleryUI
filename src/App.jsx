import axios from 'axios'
import React, { use, useEffect } from 'react'
import { useState } from 'react'


const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1)

  const getData = async()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`) 
    setUserData(response.data);
  }

  useEffect(()=>{
    getData();
  },[index])

  let printUserData = <h3 className=' font-semiboldtext-lg text-gray-500 absolute top-1/2 left-1/2 -translate-x-1 -translate-y-1/2'>Loading.....</h3>
  if(userData.length > 0){
    printUserData = userData.map(function(elem,idx){
      return <div key={idx}>
        <a href={elem.url}>
          <div className='flex justify-between items-center'>
             <img src={elem.download_url}className='hover:scale-105 h-60 w-60  object-cover m-2 rounded-lg'/>
          </div>
             <h2 className='flex justify-center font-semibold'>{elem.author}</h2>
        </a>
      </div>
        
})
}
    return (
    <div className='bg-black overflow-auto h-screen p-4 text-white' >
       <div className='flex flex-wrap justify-center items-center gap-5 p-2 h-[90%] '>
        {printUserData}
       </div>

       <div className='flex justify-center items-center p-6 mt-4 gap-6'>
        <button style={{opacity: index==1? 0.5 : 1}} className='bg-linear-to-r from-blue-800 via-purple-700 to-pink-600 cursor-pointer active:scale-95 text-sm text-white font-bold py-2 px-6 rounded'
         onClick={()=>{
              if(index > 1){
                setIndex(index - 1)
                setUserData([])
              }
         }}>
          Prev</button>
          <h3>Page {index}</h3>
        <button className='bg-linear-to-r from-blue-800 via-purple-700 to-pink-600 cursor-pointer active:scale-95 text-sm text-white font-bold py-2 px-6 rounded' 
         onClick={()=>{
              setIndex(index + 1)
              setUserData([]) 
         }}>
          Next</button>
       </div>
    </div> 


  )
}
export default App 