import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getMealsDetails } from '../services/meals'
import Youtube from "../assets/youtube.svg" 
import Source from "../assets/source.svg" 
import Footer from '../componants/Footer'
export default function MealDetails() {
  const {id} = useParams()

    const [meal, setMeal] = useState(null)
  
  const fetchGetMealDetails = async ()=> {
const data = await getMealsDetails(id)
setMeal(data.meals[0])
  }
  useEffect(()=> {
fetchGetMealDetails()
  },[id]
)
  return <>
{meal && (
  <div className="mt-10">

 
    <h1 className="text-5xl font-bold mb-8 " style={{ fontFamily: "Pacifico" }}>
      {meal.strMeal}
    </h1>

    <div className="grid lg:grid-cols-3 gap-10">

     
      <div>
        <div className="rounded-2xl overflow-hidden shadow-md">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full rounded-2xl"
          />
        </div>

        <div className="flex gap-4 mt-6">
          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
            >
            <img src={Youtube} alt="youtube" />   youtube
            </a>
          )}

          {meal.strSource && (
            <a
              href={meal.strSource}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
            >
              <img src={Source} alt="source" /> source
            </a>
          )}
        </div>
      </div>

     
      <div className="leading-7 text-gray-800">
        <p>{meal.strInstructions}</p>
      </div>

   
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-4 border-b pb-2">
          Ingredients
        </h2>

        <ul className="space-y-3">
          {[...Array(20)].map((_, i) => {
            const ingredient = meal[`strIngredient${i + 1}`]
            const measure = meal[`strMeasure${i + 1}`]

            if (!ingredient) return null

            return (
              <li
                key={i}
                className="flex justify-between border-b pb-2 text-sm"
              >
                <span>{ingredient}</span>
                <span className="font-medium">{measure}</span>
              </li>
            )
          })}
        </ul>
      </div>

    </div>
  </div>
  
)}
<Footer/>
  </>
}
 