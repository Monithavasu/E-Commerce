import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { _Auth } from '../../../../Backend/BackendBass';
import { useNavigate } from 'react-router-dom';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const Login = () => {
  let[data,setData]=useState({
    email:"",
    password:""
  }) 
 console.log(data);

 let boothni=useNavigate();
  

  function handleData(e){
    let {value,name}=e.target
    setData({
      ...data,
      [name]:value
    })
  }
  let _Auth=getAuth()
  function handlingSubmit(e){
    e.preventDefault()
      console.log(data)
      try{
         let user=signInWithEmailAndPassword(_Auth, data.email,data.password)
         toast.success("login Successful")
         boothni("/home")
      }
      catch(err){ 
        toast.error(err.message)
      }
    
    //let data=createUserWithEmailAndPassword(_Auth,data.email,data.password)
  }
  
  return (
      <section className='bg-slate-900 w-full h-[calc(100vh-75px)] flex items-center flex-col gap-2 p-30 '>
        <header>
          <h1 className='text-purple-500 text-3xl font-bold'>Login Page</h1>
        </header>

        <main className='w-[400px] bg-slate-500 rounded-md'>
          <form action="" onSubmit={(e)=>handlingSubmit(e)} className='flex flex-col gap-3 p-6 text-white'>
            <div>
              {/* User Email */}
              <label htmlFor="" className='font-[500] text-[16px] tracking-wider'>Email : </label>
              <input type="text"
                     name='email'
                     placeholder='Email'
                     value={data.email}
                     onChange={(e)=> handleData(e)}
                     className='w-full p-1 pl-3 border border-amber-50 rounded-md outline-none placeholder:text-grey ' />
            </div>

            <div className='relative'>
              {/* User Password */}
              <label htmlFor="" className='font-[500] text-[16px] tracking-wider'>Password : </label>
              <input type='text'
                     name='password'
                     placeholder='Password'
                     value={data.password}
                     onChange={(e)=> handleData(e)}
                     className='w-full p-1 pl-3 border border-amber-50 rounded-md outline-none placeholder:text-grey ' />
                    
            </div>

           <button className='w-full bg-purple-600 text-white rounded-md cursor-pointer p-2'>Login</button>

          </form>
        </main>
      </section>
  )
}

export default Login