import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleUnlock = () => {
    if (password === "Love You Khushi") {
      navigate("/continue");
    } else {
      setError("Wrong Password Princess 😢");
      setPassword("");
    }
  };

  return (
    <div
      className="
        min-h-screen romantic-bg
        flex flex-col items-center justify-center px-4 text-center
      "
    >
      {/* 🎶 Background Music */}
      <audio autoPlay loop>
        <source src="/love.mp3" type="audio/mp3" />
      </audio>

      <div className="bg-white/30 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl max-w-md w-full border border-white/30">
        <h1 className="text-3xl md:text-4xl font-extrabold text-pink-700 drop-shadow-sm leading-snug">
          A little surprise for
          <br /> someone special 💖
        </h1>

        {/* Password Input Box */}
        <div className="relative mt-6 w-full">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            placeholder="Enter Password 🔒"
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full p-3 rounded-2xl text-center
              border border-pink-500 outline-none
              text-pink-700 font-semibold
            "
          />

          {/* 👁️ Eye Toggle */}
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="
              absolute right-4 top-1/2 -translate-y-1/2 text-xl cursor-pointer
              text-pink-700 hover:text-pink-900 transition
            "
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-500 font-medium mt-2 animate-pulse">
            {error}
          </p>
        )}

        {/* Unlock Button */}
        <button
          onClick={handleUnlock}
          className="
            mt-6 w-full bg-pink-600 hover:bg-pink-700
            text-white text-xl font-semibold py-3 rounded-2xl shadow-xl
            transition-all duration-300 active:scale-95 cursor-pointer animate-bounce
          "
        >
          Unlock My Heart ❤️
        </button>
      </div>
    </div>
  );
}

export default Welcome;
