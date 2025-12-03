import React from "react";
import { useNavigate } from "react-router-dom";

function LastThings() {
  const navigate = useNavigate();

  return (
    <div
      className="
        min-h-screen transition-bg
        flex items-center justify-center
        text-center overflow-hidden relative px-4
      "
    >
      {[...Array(20)].map((_, i) => (
        <span
          key={i}
          className="absolute text-pink-600 text-3xl animate-bounce"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${2 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        >
          ❤️
        </span>
      ))}

      <div className="relative z-10 bg-white/20 backdrop-blur-xl p-6 md:p-10 rounded-3xl border border-white/30 shadow-2xl max-w-xl">
        <h1 className="text-3xl md:text-5xl font-extrabold text-pink-700 drop-shadow-lg mb-4 leading-snug">
          I LOVE YOU SO MUCH<br />MY PRINCESS ❤️✨
        </h1>

        <p className="text-lg md:text-2xl text-pink-900 font-medium mb-8">
          You are the reason behind my happiest smiles 💗 <br />
          Forever yours… and only yours 😘 <br />
          It's my promise and I'll never break that 💞
        </p>

        {/* Continue Button */}  
        <button
          onClick={() => navigate("/her-answer")}  // 👈 Redirect
          className="
            bg-pink-600 hover:bg-pink-700 text-white font-semibold
            py-3 px-10 rounded-2xl shadow-xl
            transition-all duration-300 active:scale-95 cursor-pointer
          "
        >
          Continue ❤️
        </button>

      </div>
    </div>
  );
}

export default LastThings;
