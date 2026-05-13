import React, { useEffect, useState } from 'react'
import HomeContentCard from './HomeContentCard'
import axios from 'axios'
import { useOutletContext } from 'react-router-dom'
import Hero from './HeroComponent/Hero'
import Footer from '../Footer/Footer'

const Home = () => {
  let [data,setData]=useState([])
  let {search}=useOutletContext()

  const [categoryFilter,setCategoryFilter]=useState("")
  const [isLoading,setIsLoading]=useState(false)
  console.log("hello"+search)

  const filteredData=data.filter((items)=>{
    const titleLower=items.title.toLowerCase();
    const categoryLower=items.category.toLowerCase();
    const matchesSearch=search?titleLower.includes(search.toLowerCase()):true;
    const matchesCategory=categoryFilter?categoryLower===categoryFilter.toLowerCase():true;
    return matchesSearch && matchesCategory;
  })

  // async function fetchingData(){
  //   // let data=await fetch("https://fakestoreapi.com/products")
  //   // let finaldata=await data.json()
  //   // console.log(finaldata);
  //   // setData(finaldata)

  //   let data=await axios.get('https://fakestoreapi.com/products')
  //   setData(data.data)
  //   console.log(data.data)
  // }

 
  

  async function fetchingData(){
    try{
      setIsLoading(true);

      let data=await axios.get('https://fakestoreapi.com/products');
      setTimeout(()=>{
        setData(data.data)
        setIsLoading(false)
      },2000) 
      
    }
    catch(error){
      console.log(error)
    }
    finally{
      setIsLoading(false)
    }
  }
   useEffect(()=>{
    fetchingData()
  },[])

  //Handle Search
  let handleSearch=data.filter((items)=>{
    return items.category.toLowerCase().includes(search.toLowerCase())
  })
  //console.log(handleSearch)
  
  //let displayData=handleSearch.length>0?handleSearch:data

  const categories=[...new Set(data.map(items=>items.category))]

  if (isLoading) {
  return (
    <div className="h-screen flex items-center justify-center bg-black">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
  return (
  <>
  <Hero/>
    <div className='flex gap-[10px] flex-wrap justify-center bg-gray-800 p-2'>
      {
        categories.map((cat)=>(<button
          key={cat}
          onClick={()=>setCategoryFilter(cat)}
          className={`px-4 py-2 rounded font-semibold ${categoryFilter.toLowerCase()===cat.toLowerCase()?'bg-gray-600 text:white':'bg-gray-800 text-white hover:bg-blue-600'} transition`}>
          {cat}
        </button>))
      }
    </div>

    <div className='w-full bg-black flex flex-wrap gap-y-20 gap-x-16 items-center justify-center pt-16'>
    {
       filteredData.map((items)=>
       <HomeContentCard ImageUrl={items.image} title={items.title} discription={items.description} price={items.price} id={items.id} rating={items.rating}/>)
    }
    </div>

    <Footer/>
  </>
  )
}

export default Home