import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import { Mymap } from './Components/Map/Map.jsx'
import AuthuserContext from './context/AuthuserContext.jsx'
import CartProvider from './context/CartContext'

createRoot(document.getElementById('root')).render(
  
  // <AuthuserContext>
  //     <RouterProvider router={Mymap}/>
  // </AuthuserContext>

  <AuthuserContext>
     <CartProvider>
       <RouterProvider router={Mymap}/>
     </CartProvider>
  </AuthuserContext>
  
  
  
  
)
