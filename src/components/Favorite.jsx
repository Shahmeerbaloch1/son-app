import { Avatar } from '@material-tailwind/react'
import React from 'react'

const Favorite = () => {
  return (
    <div className='w-[53%]  h-28 flex gap-6  absolute left-32 top-[700px]'>
      <div className='w-1/2 h-28 rounded-lg border shadow-xl px-4 py-1'>
      <div>
        <h1 className='text-xl font-bold'>My Friends</h1>
        <p className='text-sm'>The Power of Friendship</p>
        </div>
        <div className='flex gap-6'>
          <Avatar src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/profile/user-2.jpg" alt="avatar" variant="rounded" />
          <Avatar src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/profile/user-3.jpg" alt="avatar" variant="rounded" />
          <Avatar src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/profile/user-4.jpg" alt="avatar" variant="rounded" />
          <Avatar src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/profile/user-5.jpg" alt="avatar" variant="rounded" />
          </div>
      </div>
      <div className='w-1/2 h-28 rounded-lg border shadow-xl px-4 py-1'>
      <div>
        <h1 className='text-xl font-bold'>Favourite Artists</h1>
        <p className='text-sm'>The Iconic Music of Prince</p>
        </div>
        <div className='flex gap-6'>
          <Avatar src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/s1.jpg" alt="avatar" variant="rounded" />
          <Avatar src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/s2.jpg" alt="avatar" variant="rounded" />
          <Avatar src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/s3.jpg" alt="avatar" variant="rounded" />
          <Avatar src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/music/s4.jpg" alt="avatar" variant="rounded" />
          </div>
      </div>
    </div>
  )
}

export default Favorite
