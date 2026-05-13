import { onAuthStateChanged, signOut } from 'firebase/auth'
import React, { createContext, lazy, useEffect, useState, } from 'react'
import { _Auth } from '../Backend/BackendBass'
import toast from 'react-hot-toast'



 export let authUser=createContext()

 function handleLogout(){
  signOut(_Auth).then(()=>{
    setUserData(null);
    // toast.error("please Login")

    localStorage.removeItem("cart");
    console.log("logged out")
  })
  .catch((err)=>{
    console.log(err);
  })
 }
 

const AuthuserContext = ({children}) => {
  let [userData,setUserData]=useState(null)
  let [loading, setLoading] = useState(true); 

  useEffect(()=>{
    let data=onAuthStateChanged(_Auth, (useData)=>{
     console.log(useData);
     
       if(useData && useData.emailVerified === true){
          setUserData(useData)
        }
     else{
      setUserData(null)
     }
     setLoading(false)
    })
    return ()=>data();
  },[]);
    console.log(userData)

     function handleLogout() {
    signOut(_Auth)
      .then(() => {
        setUserData(null)

        // 🔥 Clear cart
        localStorage.removeItem("cart")

        console.log("Logged out successfully")
      })
      .catch((err) => console.log(err))
  }
    
  return (
    <div>
        <authUser.Provider value={{userData,handleLogout,loading}}>
             {children}
        </authUser.Provider>
    </div>
  )
}

export default AuthuserContext