import React from 'react'
import CategoryHeader from '../componants/CategoryHeader'
import { Outlet } from 'react-router-dom'
import Footer from '../componants/Footer'

export default function CategoryLayout() {
  return <>
  <CategoryHeader/>
  <Outlet/>
    <Footer/>
  </>
}
 