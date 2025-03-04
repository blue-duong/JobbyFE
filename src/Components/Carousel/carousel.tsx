import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
const carousel1 = "https://res.cloudinary.com/dyilvah0c/image/upload/v1741091210/Jobby/ynm9xjstaeezcsxe3apz.png"
const carousel2 = "https://res.cloudinary.com/dyilvah0c/image/upload/v1741091192/Jobby/amschucq8m684zarvceq.png"
const carousel3 = "https://res.cloudinary.com/dyilvah0c/image/upload/v1741091183/Jobby/x4nqsbofw2aflxlytyvf.png"
const carousel4 = "https://res.cloudinary.com/dyilvah0c/image/upload/v1741091157/Jobby/en1jf2ekfwq0uxemcdkn.png"
const carousel5 = "https://res.cloudinary.com/dyilvah0c/image/upload/v1741091118/Jobby/ld2wfotw2mzoj17yz9ye.png"
const carousel6 = "https://res.cloudinary.com/dyilvah0c/image/upload/v1741091115/Jobby/g0qsp13xh8ecgnl9o5ru.png"
const images = [
  carousel1,
  carousel2,
  carousel3, 
  carousel4, 
  carousel5,
  carousel6
];

export default function Carousel() {
  return (
    <div className="w-full mx-auto overflow-clip object-cover shadow-lg relative justify-center items-center">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="w-full h-auto"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <img src={image} alt={`Slide ${index}`} className="w-full h-full object-cover object-[50%_20%]" />
            <div className="absolute inset-0"></div>
          </SwiperSlide>
        ))}
         <></>
      </Swiper>
      {/* <div className="swiper-button-prev text-white"></div>
      <div className="swiper-button-next text-white"></div> */}
{/* 
      <div className="absolute top-0 md:mx-8 w-full h-full flex flex-col justify-left text-left text-white p-4 z-10">
        <img src={logo} alt="logo" className="mt-6 max-w-28 md:max-w-40 xl:max-w-60 mb-[-60px]" />
        <p className="text-2xl mt-6 font-bold text-white mt-2 font-big-shoulders md:text-4xl xl:text-5xl uppercase md:w-1/2 ">
          Nền tảng tìm việc làm thời vụ hàng đầu
        </p>
        <p className="text-white mt-2 text-lg md:mt-6 md:text-2xl">
          Uy tín - Tận tâm - Nhanh chóng - Thuận tiện
        </p>
      </div> */}
    </div>
  );
}