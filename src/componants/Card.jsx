import React from "react";
import { Link } from "react-router-dom";
import Regional from "../assets/Regional.svg";

export default function Card({ meal }) {
  return (
    <div className="bg-white rounded-3xl shadow-md p-6 my-10 text-center relative hover:scale-105 group transition-all duration-300 hover:shadow-2xl ">

   
      <div className="w-48 h-48 mx-auto -mt-20 rounded-full overflow-hidden transition-transform duration-700 group-hover:rotate-360">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      <h2 className="text-2xl font-bold mt-4">
        {meal.strMeal}
      </h2>

    
      <div className="flex items-center justify-center gap-2 mt-2">
        <img src={Regional} alt="Regional" className="w-5" />
        <h3 className="text-emerald-500 font-medium">
          {meal.strArea}
        </h3>
      </div>

   
      <Link
        to={`/mealdetails/${meal.idMeal}`}
        className="inline-block mt-4 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-full transition-all duration-300"
      >
        View Recipe
      </Link>

    </div>
  );
}
