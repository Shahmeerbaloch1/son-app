import React from 'react'
import Slider from './Drawer'

import { AudioLines, CircleUserRound, Luggage, Presentation, Search, Settings, Weight } from 'lucide-react'
import Theme from './Theme'
import Login from './Login'
import Notification from './Notification'
import Shop from './Shop'
import Country from './Country'

const Navbar = () => {
  return (
    <div className='flex'>
    <div className='w-[70px] h-screen shadow-2xl flex flex-col items-center gap-6'>
    <AudioLines className='my-6 font-bold text-2xl' />
        <Presentation />
        <Weight />
        <Luggage />
        <CircleUserRound />
        <Settings />
    </div>
    <div className='w-full h-[60px] shadow-md flex items-center justify-between gap-6'>
        
    
    <div className='flex gap-7 items-center text-gray-600'>
        <Slider/>
    <Search/>
    <h1>App</h1>
    <h1>Chats</h1>
    <h1>Calender</h1>
    <h1>Email</h1>
    </div>
    <div className='flex gap-6 items-center p-6'>
        <Theme/>
        <Country/>
        <Shop/>
        <Notification/>
        <Login/>
    </div>
    </div>
    </div>
  )
}

export default Navbar
