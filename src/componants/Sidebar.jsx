import React from 'react'
import { Link } from 'react-router-dom'
import logo from "../assets/logo.png"
import Meals from "../assets/Meals.svg"
import menu from "../assets/menu.svg"

export default function Sidebar({isOpen,setIsOpen}) {
  return <>
  <div className=" bg-gray-200 py-5 px-3 md:hidden">
    <img src={menu} alt="menu icon" className='w-6 h-6 cursor-pointer' onClick={()=>setIsOpen(true)} />
  </div>
  <div className={`pt-8 px-3 fixed inset-y-0 left-0 bg-white w-56
     ${isOpen ? 'translate-x-0' : '-translate-x-100'} transition-transform duration-300 md:translate-x-0 ` }>
    <div className="">
      <img src={logo} alt="logo" className='w-full' />
    </div>
    <ul className="flex flex-col gap-5 ">
      <li><Link to={"/"} className='flex gap-2 bg-orange-400 text-xl font-bold text-white px-3 py-2 rounded-xl shadow-2xl hover:scale-105'>  <img src={Meals} alt="icon Meals" />Meals</Link></li>
      <li><Link to={"/"} className='flex gap-2 border border-gray-300  text-xl   px-3 py-2 rounded-xl shadow-2xl hover:scale-105 '><img src={Meals} alt="icon Ingredients" />Ingredients</Link></li>
      <li><Link to={"/"} className='flex gap-2 border border-gray-300  text-xl   px-3 py-2 rounded-xl shadow-2xl hover:scale-105'><img src={Meals} alt="icon Area" />Area</Link></li>
    </ul>
  </div>
  
  </>
}
 