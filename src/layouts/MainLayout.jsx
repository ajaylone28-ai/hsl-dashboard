import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'

export default function MainLayout(){
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="min-h-screen flex">
      <Sidebar collapsed={collapsed} onToggle={()=>setCollapsed(!collapsed)} />
      <div className="flex-1">
        <Header onToggle={()=>setCollapsed(!collapsed)} />
        <Outlet />
      </div>
    </div>
  )
}
