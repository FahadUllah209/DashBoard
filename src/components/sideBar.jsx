import React from 'react'
import logo from '../assets/SnowLogo.png'
import chart from '../assets/ChartPieSlice.png'
import eicon from '../assets/E-Icon.png'
import Picon from '../assets/P-Icon.png'
import Uicon from '../assets/U-Icon.png'
import Aicon from '../assets/A-Icon.png'
import Cicon from '../assets/C-Icon.png'
import Bicon from '../assets/B-Icon.png'
import Sicon from '../assets/S-Icon.png'
import Avatar from '../assets/Avatar.png'



const Sidebar = () => {
  return (
    <div className=' w-55 flex flex-col items-center py-4'>
     {/* logo */}
    <div className='w-[188px] h-[48px] flex  items-center px-3 gap-2'>
        <img src={logo} alt="Frame" className="w-[32px] h-[32px]" />
        <p className="">SNOWUI</p>

          
    </div>

    {/* Nagvigation  */}
    <ul>
        <li className='hover:bg-[#0000000A] rounded-lg'>
            <a href="#OverView" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={chart} alt="" />
                <p>OverView</p>
            </a>
        </li>
        <li className='hover:bg-[#0000000A] rounded-lg'>
            <a href="#eCommerce" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={eicon} alt="" />
                <p>eCommerce</p>
            </a>
        </li>
        <li className='hover:bg-[#0000000A] rounded-lg'>
            <a href="#Project" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={Picon} alt="" />
                <p>Projects</p>
            </a>
        </li>
        <li className='hover:bg-[#0000000A] rounded-lg'>
            <a href="#User" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={Uicon} alt="" />
                <p>User Profile</p>
            </a>
        </li>
        <li className='hover:bg-[#0000000A] rounded-lg'>
            <a href="#Account" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={Aicon} alt="" />
                <p>Account</p>
            </a>
        </li>
        <li className='hover:bg-[#0000000A] rounded-lg'>
            <a href="#Corporate" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={Cicon} alt="" />
                <p>Corporate</p>
            </a>
        </li>
        <li className='hover:bg-[#0000000A] rounded-lg'>
            <a href="#Blog" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={Bicon} alt="" />
                <p>Blog</p>
            </a>
        </li>
        <li className='hover:bg-[#0000000A] rounded-lg'>
            <a href="#Social" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={Sicon} alt="" />
                <p>Social</p>
            </a>
        </li >


          <li className='mt-20'>
            <a href="#" className='w-[188px] h-[48px] flex items-center px-4 gap-2'>
                <img src={Avatar} alt="" />
                <p>ByeWind</p>
            </a>
        </li>
        

    </ul>
    
    
    </div>
  )
}

export default Sidebar