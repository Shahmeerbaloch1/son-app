import React from 'react'
import Follower from '../components/Follower'
import Recent from '../components/Recent'
import Favorite from '../components/Favorite'
import Music from '../components/Music'
import MusicDashboard from '../components/MusicDasboard'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <div className='w-full h-[230vh] flex'>
      <div className='w-full'><Navbar/></div>
      <div>
      <div>
      <Follower/>
      </div>
      <div>
        <Recent/>
      </div>
      <div>
        <Favorite/>
      </div>
      </div>
      <div className='absolute right-[-100px] top-[130px] w-1/2 h-full'><Music/></div>
     <div className='absolute bottom-[-800px] w-full h-full flex justify-center items-center'> <MusicDashboard/></div>
    </div>
  )
}

export default Home
