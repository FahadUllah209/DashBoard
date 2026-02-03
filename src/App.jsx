import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from './components/sideBar'
import Header from './components/header'
import DashBoard from './components/dashBoard'

function App() {
  const [count, setCount] = useState(0)


  return (
    <div className='min-h-screen bg-[#F5F5F6]'>

      <div className='flex h-screen overflow-hidden w-screen'>
        <Sidebar />
        <DashBoard />
      </div>
    </div>
  )
}

export default App
