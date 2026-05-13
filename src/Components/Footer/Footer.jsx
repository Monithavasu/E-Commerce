import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (

    <footer>
      <Link to='/home'><button className='bg-gray-700 w-full h-12 text-gray-300'>Back to top</button></Link>
      <div className='bg-[url(https://i.pinimg.com/1200x/c3/e8/15/c3e8157d04ba325bcdac813aca9c0597.jpg)] bg-no-repeat bg-cover bg-center h-[500px] text-white flex flex-col object-center justify-center pl-[100px]'>
        <h4 className='text-[20px]'>Need Help?</h4>
        <h1 className='text-[40px]'>We are here to help</h1>
        <p className='text-[20px]'>our team are here to mack your shopping stress free</p>
        <button className='-ml-[93%] text-[20px] mt-[20px] h-[40px] '>contact us</button>
      </div>
      <div className='flex justify-around bg-gray-700 p-[30px] '>
        <div>
          <h1 className='text-[18px] text-white'>Get to Know</h1>
          <ul className='text-[14px] text-gray-400'>
            <li>About Amazon</li>
            <li>Careers</li>
            <li>Press Releases</li>
            <li>Amazon Science</li>
          </ul>
        </div>
        <div>
          <h1 className='text-[18px] text-white'>Connect with Us</h1>
          <ul className='text-[14px] text-gray-400'>
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
          </ul>
        </div>
        <div>
          <h1 className='text-[18px] text-white'>Make Money with us</h1>
          <ul className='text-[14px] text-gray-400'>
            <li>sell on Amazon</li>
            <li>Sell under Amazon Accelerator</li>
            <li>Protect and Build Your Brand</li>
            <li>Amazon Global Selling</li>
            <li>Supply to Amazon</li>
            <li>Become an Affiliate</li>
            <li>Fulfilment by Amazon</li>
            <li>Advertise Your Products</li>
            <li>Amazon Pay on Merchants</li>
          </ul>
        </div>
        <div>
          <h1 className='text-[18px] text-white'>Let Us Help You</h1>
          <ul className='text-[14px] text-gray-400'>
            <li>Your Account</li>
            <li>Returns Centre</li>
            <li>Recalls and Product Safety Alerts</li>
            <li>100% Purchase Protection</li>
            <li>Amazon App Download</li>
            <li>Help</li>
          </ul>
        </div>
      </div>
      <hr />
      <div className='flex justify-center items-center gap-10 bg-gray-700 pb-[20px] pt-[20px]'>
        <h1 className='text-[20px] text-white'>logo</h1>
        <div >
          <select className='text-[15px] text-gray-300 text-center border border-gray-400 rounded-[2px] w-[120px] p-[2px] m-3'>
            <option value="" lang='en'>🌐 english</option>
            <option value="" lang='ka'>ಕನ್ನಡ</option>
            <option value="" lang='hi'>हिंदी</option>
            <option value="" lang='ma'>मराठी</option>
            <option value="" lang='te'>తెలుగు</option>
            <option value="" lang='ta'>தமிழ்</option>
          </select>
          <button className='text-[15px] text-gray-300 text-center border border-gray-400 rounded-[2px] w-[90px] p-[2px]'>India</button></div>
      </div>
    </footer>
  
  )
}

export default Footer