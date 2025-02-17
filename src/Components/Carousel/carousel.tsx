import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
const carousel1 = new URL("../../assets/carousel/IMG_20250205_162819.jpg", import.meta.url)
  .href;
const carousel2 = new URL("../../assets/carousel/IMG_20250205_162856.jpg", import.meta.url)
  .href;
const carousel3 = new URL("../../assets/carousel/IMG_20250205_162953.jpg", import.meta.url)
  .href;
const carousel4 = new URL("../../assets/carousel/IMG_20250205_163042.jpg", import.meta.url)
  .href;
const carousel5 = new URL("../../assets/carousel/IMG_7626.JPG", import.meta.url)
  .href;
import logo from "../../assets/logo/logo.png";
const images = [
  carousel1,
  carousel2,
  carousel3, carousel4, carousel5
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
        autoplay={{ delay: 10000, disableOnInteraction: false }}
        loop
        className="w-auto h-80 sm:h-80 md:h-96 lg:h-96 xl:h-[32rem]"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <img src={image} alt={`Slide ${index}`} className="w-full h-full object-cover object-[50%_20%]" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
          </SwiperSlide>
        ))}
         <></>
      </Swiper>
      {/* <div className="swiper-button-prev text-white"></div>
      <div className="swiper-button-next text-white"></div> */}

      <div className="absolute top-0 md:mx-8 w-full h-full flex flex-col justify-left text-left text-white p-4 z-10">
        <img src={logo} alt="logo" className="mt-6 max-w-28 md:max-w-40 xl:max-w-60 mb-[-60px]" />
        <p className="text-2xl mt-6 font-bold text-white mt-2 font-big-shoulders md:text-4xl xl:text-5xl uppercase md:w-1/2 ">
          Nền tảng tìm việc làm thời vụ hàng đầu
        </p>
        <p className="text-white mt-2 text-lg md:mt-6 md:text-2xl">
          Uy tín - Tận tâm - Nhanh chóng - Thuận tiện
        </p>
      </div>
    </div>
  );
}