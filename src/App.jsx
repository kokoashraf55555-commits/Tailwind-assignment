
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Layout'
import CategoryLayout from './pages/CategoryLayout'
import AllMeals from './pages/AllMeals'
import CategoryMeails from './pages/CategoryMeails'
import MealDetails from './pages/MealDetails'


function App() {
const routes = createBrowserRouter([
  {path: '/', element:<Layout/>, children:[

    {path:'', element:<CategoryLayout/>,children:[
      {index:true, element:<AllMeals/>},
      {path:'/category/:name', element:<CategoryMeails/>}
    ]},
    {path:'mealDetails/:id',element:<MealDetails/>}
  ]}
])

  return (
    <>
   <RouterProvider router={routes}></RouterProvider>

  
    </>
  )
}

export default App
