import React from 'react'
import Artist from './Artist'

const Follower = () => {
  return (
    <div className='absolute left-32 w-[53%] h-[190px] rounded-xl top-32  border shadow-2xl'>
    <div className='flex flex-col p-3 my-2'>
    <h1 className='font-bold'>Follow Artists</h1>
     <p className='text-sm font-normal'>Tips for Following Local Artists</p></div>
     <div className=' w-[100%] flex flex-col items-center  h-[150px]'> 
     
         <Artist/>
         </div>
    </div>
  )
}

export default Follower
