import React, { useState } from 'react'
import Sidebar from './componants/Sidebar'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false)
  return <>
  <div className="flex flex-col md:flex-row">
     <Sidebar isOpen={isOpen} setIsOpen={setIsOpen}/>
     <main className="pt-10 px-3 md:px-6 lg:px-12  bg-gray-200 min-h-screen md:ml-56" onClick={()=>setIsOpen(false)}>
  <Outlet/>
 </main>
  </div>
 
  </>
}
 