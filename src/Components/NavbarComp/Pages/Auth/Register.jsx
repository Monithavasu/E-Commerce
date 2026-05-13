import React, { useContext, useState } from 'react'
import {createUserWithEmailAndPassword, sendEmailVerification} from 'firebase/auth'
import { _Auth } from '../../../../Backend/BackendBass'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { authUser } from '../../../../context/AuthuserContext'



const Register = () => {
    let [data,setData]=useState({
      name:"",
      email:"",
      password:"",
      conformPassword:""
    })

    let [showPassword,setShowPassword]=useState(false)
    let [showConfirmPassword,setShowConfirmPassword]=useState(false)
    
 //navigate 
let bootni=useNavigate()

let dataa=useContext(authUser)
console.log(dataa)

     function handleData(e){
      let {value,name}=e.target
      setData({
        ...data,
        [name]:value
      })
    }

   async function handlingSubmit(e){
      e.preventDefault()

      try{
           if(data.password===data.conformPassword){
              
               let {email,password}=data;
               let FireData= await createUserWithEmailAndPassword(_Auth,email,password)
               console.log(FireData);

               let emailverify=await sendEmailVerification(FireData.user)
               console.log(emailverify)
               //confirm("email verification sent")
               toast.success("email verification sent");
               bootni('/login')
           }
           else{
            console.log("password mismatch")
            toast.error("password Mismatch")

            setData({
              ...data,
              password:"",
              conformPassword:""
            })
           }
      }
      catch(err){
        console.log(err)
        toast.error(err.message.slice(16,))
      }

      console.log(data);
      // let {email,password}=data;

      // let FireData= createUserWithEmailAndPassword(_Auth,email,password)
      // console.log(FireData);
     
    }
    console.log(data)

  return (
     <section  className='bg-slate-900 w-full h-[calc(100vh-75px)] flex items-center flex-col gap-3 p-15'>
      <header>
        <h1 className='text-purple-500 text-3xl font-bold'>Register Page</h1>
      </header>

      <main className='w-[400px] bg-slate-500 rounded-md'>
        <form action="" onSubmit={(e)=>handlingSubmit(e)} className='flex flex-col gap-3 p-6 text-white'>
           
          <div>
            {/* User Name*/}
              <label htmlFor="" className='font-[500] text-[16px] tracking-wider'>User Name: </label>
              <input type="text"
                     name='name'
                     placeholder='User Name'
                     value={data.name}
                     onChange={(e)=> handleData(e)}
                     className='w-full p-1 pl-3 border border-amber-50 rounded-md outline-none placeholder:text-grey ' />
          </div>

          <div>
             {/* User Email*/}
              <label htmlFor="" className='font-[500] text-[16px] tracking-wider'>Email: </label>
              <input type="text"
                     name='email'
                     placeholder='User Email'
                     value={data.email}
                     onChange={(e)=> handleData(e)}
                     className='w-full p-1 pl-3 border border-amber-50 rounded-md outline-none placeholder:text-grey' />
          </div>

          <div className='relative'>
             {/* User Password*/}
              <label htmlFor="" className='font-[500] text-[16px] tracking-wider'>Password: </label>
              <input type={showPassword?"text":"password"}
                     name='password'
                     placeholder='Password'
                     value={data.password}
                     onChange={(e)=> handleData(e)}
                     className='w-full p-1 pl-3 border border-amber-50 rounded-md outline-none placeholder:text-grey' />

                      <span
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-9 cursor-pointer text-black"
                           >
                           {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </span>
          </div>

          <div className='relative'>
             {/* User Conform Password*/}
              <label htmlFor="" className='font-[500] text-[16px] tracking-wider'>Conform Password: </label>
              <input type={showConfirmPassword?"text":"password"}
                     name='conformPassword'
                     placeholder='Comform Password'
                     value={data.conformPassword}
                     onChange={(e)=> handleData(e)}
                     className='w-full p-1 pl-3 border border-amber-50 rounded-md outline-none placeholder:text-grey' />
                      <span
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-9 cursor-pointer text-black"
                           >
                           {showConfirmPassword? <FaEyeSlash/> : <FaEye/>}
                      </span>
          </div>
                     

          <input type="Submit" 
          className='w-full bg-purple-600 text-white rounded-md cursor-pointer p-2'/>
        </form>
      </main>
     </section>
    
  
  )
}

export default Register