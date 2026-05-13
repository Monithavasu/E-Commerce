import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { authUser } from '../../../context/AuthuserContext';
import { BsCart4 } from "react-icons/bs";
import { myCart } from '../../../context/CartContext';

const Menu = ({search,setSearch}) => {
 let {userData,handleLogout}=useContext(authUser)
 console.log("Context user"+userData);
 let {cart}=useContext(myCart)

 
 
  function validuser(){
    return (
      <div className='flex items-center gap-10'>
        <section className='flex cursor-pointer gap-2 items-center'>
            <img className='w-8 rounded-full' src={userData?.photoURL||"https://th.bing.com/th/id/OIP.TtQ2FWvwnpv3wFG-Ylin-AHaHa?w=165&h=180&c=7&r=0&o=7&pid=1.7&rm=3"} alt="" />
            <p>{userData?.displayName||"Monitha"}</p>
        </section>
        <NavLink to='/cart' className='flex'><BsCart4 /><sup >{cart.length}</sup></NavLink> 
        <button to='/register' onClick={handleLogout}>Logout</button>
      </div>
    )
  }

  // function invaliduser(){
  //   return(
  //       <>
  //       <Link to="/login">Login</Link>
  //       <Link to="/register">Register</Link>
  //       </>
  //   )
  // }

  function invaliduser(){
    return(
      <>
     <Link to='/login'>Login</Link>
     <Link to='/login'>Register</Link>
      </>
    )
  }
  
  return (
     <div className='flex justify-end gap-10'>
    {/* Search Bar */}
      <form className='relative'>
        <CiSearch className='absolute top-2 left-2'/>
        <input type="text"
               placeholder='search'
               className='pl-[30px] py-1 bg-[#fffdfd27] rounded-[50px] outline-none border-none'
               value={search}
               onChange={(e)=>setSearch(e.target.value)}/>
      </form>
     
     
      <div className='rightnav flex justify-between gap-15'>
        <Link to="/home">Home</Link>
      </div>

      <div className='flex items-center gap-6'>
         {
           userData?.emailVerified===true?validuser():invaliduser()
         }
      </div>
    </div>
  )
}

export default Menu