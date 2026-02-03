import React from 'react'
import Headerback from '../assets/Sidebar-btn.png'
import Star from '../assets/Header-Star.png'
import Search from '../assets/SearchIcon.png'
import SunIcon from '../assets/SunIcon.png'
import TimeIcon from '../assets/TimeIcon.png'
import BellIcon from '../assets/BelIcon.png'

const Header = () => {
    return (
        <div className='h-[40px] w-full px-4 flex justify-between items-center'>
            <div className="header-left">
                <ul className='flex items-center space-x-2'>

                    <li className='flex items-center justify-center w-10 h-10'>
                        <img
                            src={Headerback}
                            alt="Back"
                            className='w-5 h-5 cursor-pointer'
                        />
                    </li>


                    <li className='flex items-center justify-center w-10 h-10'>
                        <img
                            src={Star}
                            alt="Star"
                            className='w-5 h-5 cursor-pointer'
                        />
                    </li>


                    <li className='flex items-center h-10 px-3'>
                        <p className='text-sm font-medium cursor-pointer hover:text-gray-500'>Dashboards</p>
                    </li>


                    <li className='flex items-center h-10 px-3'>
                        <p className='text-sm font-medium cursor-pointer hover:text-gray-500'>Overview</p>
                    </li>
                </ul>
            </div>

            <div className="header-right ">
                <ul className='flex justify-between items-center'>

                    <li className="relative">
                        <img
                            src={Search}
                            alt="Search"
                            className='w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer'
                        />
                        <input
                            type="text"
                            placeholder='Search...'
                            className='w-[160px] h-[36px] px-2 rounded-xl bg-[#0000000A] pl-10 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-400'
                        />
                    </li>

                    <li className='flex items-center justify-center w-10 h-10'>
                        <img
                            src={SunIcon}
                            alt="Theme Toggle"
                            className=' cursor-pointer'
                        />
                    </li>
                    <li className='flex items-center justify-center w-10 h-10'>
                        <img
                            src={TimeIcon}
                            alt="Theme Toggle"
                            className=' cursor-pointer'
                        />
                    </li>
                    <li className='flex items-center justify-center w-10 h-10'>
                        <img
                            src={BellIcon}
                            alt="Theme Toggle"
                            className=' cursor-pointer'
                        />
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default Header

