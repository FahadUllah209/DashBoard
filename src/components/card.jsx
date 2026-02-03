import React from 'react'
import CradIcon from '../assets/CardIcon.png'
import CardDown from '../assets/CardDown.png'

const Card = () => {
    return (
        <div className='flex justify-between w-full'>
            <div className='flex justify-between bg-gradient-to-b from-[#007AFF] to-[#7db7f5] w-[240px] h-[100px] rounded-3xl p-4 mx-4 my-4 text-white'>
                <div className='card-left flex flex-col justify-between'>
                    <p>View</p>
                    <p className='font-bold'>7,620</p>
                </div>
                <div className='card-right card-left flex flex-col justify-between items-center'>
                    <img src={CradIcon} alt="Card Icon" className='w-[40px]' />
                    <p className=''>+11.01%</p>
                </div>
            </div>
            <div className='flex justify-between bg-gradient-to-b from-[#2a333d] to-[#707d8b] w-[240px] h-[100px] rounded-3xl p-4 mx-4 my-4 text-white'>
                <div className='card-left flex flex-col justify-between'>
                    <p>View</p>
                    <p className='font-bold'>7,620</p>
                </div>
                <div className='card-right card-left flex flex-col justify-between items-center'>
                    <img src={CardDown} alt="Card Icon" className='w-[40px]' />
                    <p className=''>+11.01%</p>
                </div>
            </div>
            <div className='flex justify-between bg-gradient-to-b from-[#007AFF] to-[#7db7f5] w-[240px] h-[100px] rounded-3xl p-4 mx-4 my-4 text-white'>
                <div className='card-left flex flex-col justify-between'>
                    <p>View</p>
                    <p className='font-bold'>7,620</p>
                </div>
                <div className='card-right card-left flex flex-col justify-between items-center'>
                    <img src={CradIcon} alt="Card Icon" className='w-[40px]' />
                    <p className=''>+11.01%</p>
                </div>
            </div>
            <div className='flex justify-between bg-gradient-to-b from-[#2a333d] to-[#707d8b] w-[240px] h-[100px] rounded-3xl p-4 mx-4 my-4 text-white'>
                <div className='card-left flex flex-col justify-between'>
                    <p>View</p>
                    <p className='font-bold'>7,620</p>
                </div>
                <div className='card-right card-left flex flex-col justify-between items-center'>
                    <img src={CardDown} alt="Card Icon" className='w-[40px]' />
                    <p className=''>+11.01%</p>
                </div>
            </div>
        </div>
    )
}

export default Card