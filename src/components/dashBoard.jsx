import React from 'react'
import Header from './header'
import Card from './card'
import CradIcon from '../assets/CardIcon.png'
import Chart from './chart'
import User from './user'

const DashBoard = () => {
    return (
        <div className='w-full py-4'>
            <Header />
            <Card />
            <User/>
        </div>
    )
}

export default DashBoard