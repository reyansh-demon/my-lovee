import React from "react";
import { useNavigate } from "react-router-dom";

function Msg() {
  const navigate = useNavigate();

  return (
    <div
      className="
        min-h-screen transition-bg
        flex flex-col items-center justify-center
        text-center px-6
      "
    >
      <h1 className="text-3xl md:text-5xl font-bold text-pink-800 drop-shadow-lg mb-6">
        I'm really sorry my princess ❤️
      </h1>
      <p className="text-lg md:text-2xl text-pink-900 mb-10 max-w-md">
        I know I made mistakes... but my heart always belongs to you 💘 Please
        forgive me 🥺
      </p>

      <button
        onClick={() => navigate("/video")} // 👈 Next Page Route (tum bata dena)
        className="
          bg-pink-600 hover:bg-pink-700
          text-white text-xl font-semibold
          py-3 px-8 rounded-3xl
          shadow-xl transition-all duration-300
          active:scale-95 animate-pulse cursor-pointer
        "
      >
        Our Beautiful Journey Together 💖✨
      </button>
    </div>
  );
}

export default Msg;
