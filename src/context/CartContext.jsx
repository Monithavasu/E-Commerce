
import React, { createContext, useContext, useEffect, useState } from 'react'
import { authUser } from './AuthuserContext'
import toast from 'react-hot-toast';

export let myCart=createContext()

const CartContext = ({children}) => {

  let {userData}=useContext(authUser)

    let [cart, setCart] = useState(()=>{
      
    let storedData = localStorage.getItem('cart');
    return storedData ? JSON?.parse(storedData) : []
  })


  useEffect(()=> {
    console.log("Cart Updated:", cart);  
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])
  

  function addCart(product) {
    if(!userData||userData.emailVerified!==true){

      toast.error("please Login");
      return;
    }
    setCart((prev) => {
      let productExists = prev.find((items) => items.id === product.id)
      if (productExists) {
        return prev.map((item) => {
          return item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        })
        
      }
      return [...prev, { ...product, quantity: 1 }]

    }
    
  )
}


function decrementQty(id) {
  // alert("hello")
  setCart((prev) =>
    prev.map((item) =>
      item.id === id ?
  {
    ...item,
    quantity: item.quantity - 1
  } :
  item
  
).filter(
  (item) => item.quantity > 0
))
}

function incrementQyt(id) {
  setCart((prev) =>
    prev.map((item) =>
      item.id === id ?
  {
    ...item,
    quantity: item.quantity + 1
  } :
  item
).filter((item) => item.quantity < 20)
)
}
function removeItem(id) {
  setCart((prev) =>
    prev.filter((item) =>
      item.id != id)
)
}

function total_price() {
  return cart.reduce((curr, items) => (
    curr = curr + items.price * items.quantity
  ), 0
)
}



return (
  <myCart.Provider value={{ cart, addCart, decrementQty, incrementQyt, removeItem, total_price }}>
      {children}
    </myCart.Provider>
  )
}


export default CartContext