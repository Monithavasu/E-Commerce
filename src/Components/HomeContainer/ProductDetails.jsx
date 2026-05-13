import React, { useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router-dom'
import { myCart } from '../../context/CartContext';

const ProductDetails = () => {
  let {addCart}=useContext(myCart)
    let Dynamicdata=useParams();
   console.log(Dynamicdata)

   let navigate=useNavigate()

    let [specificdata,setSpecificdata]=useState();
     async function fetchingData(){
        let data=await fetch(`https://fakestoreapi.com/products/${Dynamicdata.id}`)
        let finaldata=await data.json()
        //console.log(finaldata);
        setSpecificdata(finaldata)
      }
    
      useEffect(()=>{
        fetchingData()
      },[])
      console.log(specificdata??"data")

        if (!specificdata) return <h2 className="text-white">Loading...</h2>
            let rating = Math.floor(specificdata?.rating?.rate || 0)
            let yellowStars = "⭐".repeat(rating)
            let whiteStars = "☆".repeat(5 - rating)
    
           function addcart(){
            addCart(specificdata);
            toast.success("cart is added");
            navigate("/cart")
           }

  return (
    <div className='w-[100vw] h-[100vh]  fixed top-0 flex items-center bg-gray-100 justify-center flex-col pt-[50px]'>
      
        <img className='w-[250] h-[250px] nb-3 hover:scale-105 transition duration-300' 
             src={specificdata?.image}></img>
        <div className='flex items-center justify-between w-[300px]'>
          <h1 className='text-red text-lg font-semibold'>Price :
            <span className='text-red-800'>-60% </span>${specificdata?.price}</h1>
           <h1 className='my-2 text-xl'>
            Ratings: <span className='text-yellow-400'>{yellowStars}</span>
                     <span className='text-white'>{whiteStars}</span>
                </h1>
        </div>
       
        <h1 className='text-xl font-bold mt-4 underline underline-offset-4'>{specificdata?.title}</h1>
        <p className='text-justify text-gray-600 text-sm mt-3 leading-relaxed text-justify w-[600px]'>{specificdata?.description}</p>
       
       <section>
       <Link to={"/home"}>
       <button className='px-4 py-[.5px]  border-2 border-blue-600 text-[black] mt-2 cursor-pointer 
        rounded-md text-sm hover-border hover:scale-[1.09] duration-[.1s] ease-in hover:text-black m-[10px] '>Close</button>
       </Link>
      <button className='w-26 h-7 rounded-sm bg-gray-600 text-white cursor-pointer
                  hover:text-black transaction-all duration-300 '
              onClick={addcart}>
        Add Cart
      </button>
       </section>
    </div>
  )
}

export default ProductDetails