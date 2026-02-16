import React, { useEffect, useState } from 'react'
import { getAlCategories } from '../services/category'
import { NavLink, useNavigate } from 'react-router-dom'

export default function CategoryHeader() {
 const navigate = useNavigate()
const [categories, setCategories] = useState([])

  const fetchData = async () => {
    const data = await getAlCategories()
    setCategories(data.meals)
    
  }


  useEffect(()=>{
    fetchData()
  },[])

  
  return <>
  <h1 className="text-4xl font-bold text-orange-500 mb-4" style={{ fontFamily: "Pacifico" }}>Learn, Cook, Eat Your Food</h1>
  <select onChange={(e)=>navigate(`/category/${e.target.value}`)} name='categories' id='categories' className="mb-4 md:hidden w-full bg-white px-4 py-2 border border-gray-200  rounded-xl  ">
    {categories.map((category) => (
      <option key={category.idCategory} value={category.strCategory}> {category.strCategory}</option>
    ))}
  </select>
  <ul className="hidden md:flex flex-wrap gap-8 mb-4">
   <li>
    <NavLink  to={`/`}  className=" px-4 py-2 rounded-3xl border border-gray-400 hover:bg-black hover:text-white cursor-pointer">All</NavLink>
    </li> 
    {categories.map((category) => 
  <li key={category.idCategory}> <NavLink  to={`/category/${category.strCategory}`}  className=" px-4 py-2 rounded-3xl border border-gray-400 hover:bg-black hover:text-white cursor-pointer">{category.strCategory}</NavLink></li>
    )}
  </ul>
  </>
}
 