import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './Pages/Logo'
import Menu from './Pages/Menu'

const Navbar = ({search,setSearch}) => {
   return (
  <nav className='w-full h-[75px] bg-slate-700 text-white flex justify-between items-center p-8'>
    <Logo/>
    <Menu search={search} setSearch={setSearch}/>
  </nav>
  )
}

export default Navbar