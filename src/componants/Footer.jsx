import React from 'react'

import logo from "../assets/logo.png"

export default function Footer() {
  return (
    <footer className=" mt-20 ">
      <div className="container mx-auto px-6 py-8">

       
        <div className="flex flex-col md:flex-row justify-between items-center">

         
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <img src={logo} alt="logo" className="w-10" />
            <h2 className="text-2xl font-bold">Recipe</h2>
          </div>

       
          <h2 className="text-2xl font-bold text-blue-600">
            Route
          </h2>

        </div>

        <div className="border-t border-gray-300 my-6"></div>

      
        <p className="text-center text-gray-600 text-sm">
          © 2025 <span className="font-semibold">Nagy Osama™</span>. All Rights Reserved.
        </p>

      </div>
    </footer>
  )
}
