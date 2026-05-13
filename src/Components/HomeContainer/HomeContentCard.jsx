import React from 'react'
import { LiaRupeeSignSolid } from "react-icons/lia";
import { Link } from 'react-router-dom';

const HomeContentCard = ({ImageUrl,title,discription,price,id,rating}) => {
  return (
    <div className='w-[280px] h-[400px] bg-radial-[at_25%_25%] from-white to-zinc-900 to-75% flex 
    flex-col justify-center items-center rounded-md shadow-bg-blue-[400] shadow-lg shadow-blue-500 pb-[4px]'>
        <img className='w-[45%] h-[50%]' src={ImageUrl} />
        <h1>⭐⭐⭐ {rating.rate}</h1>
        <h1 className='font-semibold text-[20px] mt-1 text-center tracking-tight'>{title.slice(0,20)}</h1>
        <p className='text-white text-justify m-[10px] text-sm center center mt'>{discription.slice(0,130)}</p>
        <div className='flex gap-[30px]'>
          <h2 className='text-[20px] font-bold text-yellow-300 mt-2 flex'><LiaRupeeSignSolid className='mt-[6px]'/>{price}</h2>
        
        <Link to={"/ProductDetails/"+id}><button className='px-4 py-[.5px]  border-2 border-blue-600 text-[#ece6e6] mt-2 cursor-pointer 
        rounded-md text-sm hover-border hover:scale-[1.09] duration-[.1s] ease-in hover:text-black'>View Info</button>
        </Link>

        </div>
        
    </div>
  ) 
}

export default HomeContentCard