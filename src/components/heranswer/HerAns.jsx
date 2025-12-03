import React from "react";
import confetti from "canvas-confetti";

function HerAns() {
  const phoneNumber = "919875220337"; // Your WhatsApp Number +91

  const yesMessage = "Yes, I'll be yours and I forgive you ❤️";
  const noMessage = "No, I won't... and I don't forgive you 😔";

  const sendToWhatsApp = (msg) => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;
    window.location.href = url;
  };

  const handleYes = () => {
    // 🎊 Confetti pop!
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#ff4081", "#ff80ab", "#e91e63"]
    });

    sendToWhatsApp(yesMessage);
  };

  const handleNo = () => {
    // ❌ Screen shake effect
    document.body.classList.add("shake");
    setTimeout(() => document.body.classList.remove("shake"), 500);

    sendToWhatsApp(noMessage);
  };

  return (
    <div
      className="
        min-h-screen transition-bg relative overflow-hidden
        flex flex-col items-center justify-center text-center px-6
      "
    >
      {/* ❤️ Heart Rain Background */}
      {[...Array(25)].map((_, i) => (
        <span
          key={i}
          className="absolute text-pink-500 text-3xl animate-heartFloat select-none"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${4 + Math.random() * 5}s`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        >
          ❤️
        </span>
      ))}

      {/* 💍 Proposal */}
      <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-10 leading-snug z-10">
        Will you be mine forever? 💍❤️
      </h1>

      {/* YES Button */}
      <button
        onClick={handleYes}
        className="
          bg-pink-600 hover:bg-pink-700
          text-white font-bold text-xl
          py-3 px-10 rounded-3xl shadow-2xl mb-4
          transition-all duration-300 active:scale-95 cursor-pointer
          z-10
        "
      >
        Yes, I'll be yours and I forgive you 💖
      </button>

      {/* NO Button */}
      <button
        onClick={handleNo}
        className="
          bg-gray-300 hover:bg-gray-400
          text-gray-800 font-semibold text-lg
          py-3 px-10 rounded-3xl shadow-xl
          transition-all duration-300 active:scale-95 cursor-pointer
          z-10
        "
      >
        No, I won't and I don't forgive you 😔
      </button>
    </div>
  );
}

export default HerAns;
