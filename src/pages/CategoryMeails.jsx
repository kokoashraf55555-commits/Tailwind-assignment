import React, { useEffect, useState } from 'react'
import { getMealsCategory } from '../services/meals'
import { useParams } from 'react-router-dom'
import Card from '../componants/Card'


export default function CategoryMeails(params) {

  const { name } = useParams()

  const [meals, setMeals] = useState([])


  const fetchMealsCategory = async () => {
    const data = await getMealsCategory(name)
    setMeals(data.meals)
  }
useEffect(()=>{
  fetchMealsCategory()
},[name])


  return <>
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-10">
      {meals.map((meal)=> <Card key={meal.idMeal} meal={meal}/>)}
   </div>
  </>
}
