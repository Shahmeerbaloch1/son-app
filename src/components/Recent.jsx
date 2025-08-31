import { CirclePlay } from 'lucide-react'
import React from 'react'

const Recent = () => {
  return (
    <div className='border w-[53%] h-[310px] rounded-xl shadow-xl p-4 absolute top-[350px]  left-32' >
      <div className=''>
          <h1 className='text-xl font-bold' >Recently Played</h1>
          <p className='text-sm text-gray-500'>What's on My Playlist This Week?</p>
      </div>
      <div className='flex gap-3 p-3'>
        <div className='border  h-[199px] w-[33%] rounded-xl  overflow-hidden shadow-xl'>
            <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/album5.jpg" alt="" />
            <div className='flex justify-between mx-2'>
                <div>
                <h1 className='text-sm font-bold'>Naach Meri Rani</h1>
                <p className='text-xs '>Guru Randhawa</p></div>
                <CirclePlay />
            </div>
        </div>
        <div className='border h-[199px] overflow-hidden w-[33%] rounded-xl shadow-xl'>
            <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/album7.jpg" alt="" />
            <div className='flex justify-between mx-2'>
                <div>
                <h1 className='text-sm font-bold'>Party Anthems</h1>
                <p className='text-xs '>Arijit Singh</p></div>
                <CirclePlay />
            </div>
        </div>
        <div className='border h-[199px] overflow-hidden w-[33%] rounded-xl shadow-xl'>
            <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/album8.jpg" alt="" />
            <div className='flex justify-between mx-2'>
                <div>
                <h1 className='text-sm font-bold'>Badshah Party</h1>
                <p className='text-xs '>Badshah</p></div>
                <CirclePlay />
            </div>
        </div>
      </div>
    </div>
  )
}

export default Recent
