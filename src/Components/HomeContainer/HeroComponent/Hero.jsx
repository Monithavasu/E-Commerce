import React from 'react'
import { Swiper ,SwiperSlide} from "swiper/react";
import { Autoplay, Navigation, Pagination,Scrollbar} from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css';
 
const Hero = () => {
  return (
    <>
    <Swiper modules={[Navigation,Pagination,Scrollbar,Autoplay]} 
        navigation 
        pagination={{clickable:true}}
        //scrollbar={{draggable:true}}
       className='h-[65vh]'
       autoplay={{
        delay:1500,
        pauseOnMouseEnter:true,
        disableOnInteraction:true,
       }}
        >
        
        <SwiperSlide>
            <img className='w-full h-[100%] object-center' src="https://i.pinimg.com/1200x/f3/9f/28/f39f28f4eb6ebf96bc6b218db205506c.jpg" alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-[100%] object-center' src="https://i.pinimg.com/1200x/d2/31/02/d23102c8e7f965ec3f96476ff7eb73fb.jpg" alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img className='w-full h-[100%] object-center' src="https://i.pinimg.com/1200x/54/9a/54/549a54ab29422b393dcf9e41274c7c64.jpg" alt="" />
        </SwiperSlide>
    </Swiper>
    </>
  )
}

export default Hero