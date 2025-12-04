import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom";

function Video() {
  const navigate = useNavigate();

  return (
    <div
      className="
        min-h-screen transition-bg
        flex flex-col items-center justify-center
        px-4 text-center
      "
    >
      <h2 className="text-3xl md:text-5xl font-extrabold text-pink-900 drop-shadow-lg mb-6">
        Our Beautiful Journey Together 💖✨
      </h2>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        loop
        className="w-full max-w-2xl"
      >
        {/* 👉 Slide 1 */}
        <SwiperSlide>
          <video
            className="w-full max-h-[70vh] rounded-2xl shadow-2xl"
            controls
            autoPlay
          >
            <source src="/special.mp4" type="video/mp4" />
          </video>
        </SwiperSlide>

        {/* 👉 Slide 2 */}
        <SwiperSlide>
          <video
            className="w-full max-h-[70vh] rounded-2xl shadow-2xl"
            controls
          >
            <source src="/khushi.mp4" type="video/mp4" />
          </video>
        </SwiperSlide>
        {/* 👉 Slide 3 */}

        <SwiperSlide>
          <video
            className="w-full max-h-[70vh] rounded-2xl shadow-2xl"
            controls
          >
            <source src="/khushi1.mp4" type="video/mp4" />
          </video>
        </SwiperSlide>
      </Swiper>

      <button
        onClick={() => navigate("/lastthings")}
        className="
          mt-8 bg-pink-600 hover:bg-pink-700
          text-white font-semibold text-lg
          py-3 px-10 rounded-2xl shadow-2xl
          transition-all duration-300 active:scale-95 cursor-pointer
        "
      >
        Last Some talks ❤️
      </button>
    </div>
  );
}

export default Video;
