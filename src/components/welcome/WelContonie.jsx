import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function WelContonie() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/msg"); 
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      className="
        min-h-screen transition-bg
        flex items-center justify-center
        text-center overflow-hidden
      "
    >
      {/* ❤️ Floating Hearts */}
      <div className="absolute inset-0">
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
      </div>

      {/* ❤️ Big Lovely Heart */}
      <div className="text-7xl md:text-9xl animate-spin text-pink-700 drop-shadow-2xl">
        💖
      </div>
    </div>
  );
}

export default WelContonie;
