import React, { useEffect, useState } from 'react'
import { getAllMeals } from '../services/meals'
import Card from '../componants/Card'
export default function AllMeals() {
  const [meals, setMeals] = useState([])
  async function fetchAllMeals(){
const data =await getAllMeals()
setMeals(data.meals)
  }
useEffect(()=>{
  fetchAllMeals()
},[])

  return <>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-10">
    {meals.map((meal)=> <Card key={meal.idMeal} meal={meal}/>)}
 </div>
  </>
}

 