// import React from "react";

// function WelcomeAnimation() {
//   return (
//     <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-pink-200">

//       {/* Floating Hearts */}
//       <div className="absolute inset-0 overflow-hidden">
//         {[...Array(15)].map((_, i) => (
//           <span
//             key={i}
//             className="absolute text-pink-500 text-3xl animate-float"
//             style={{
//               left: `${Math.random() * 100}%`,
//               animationDuration: `${5 + Math.random() * 5}s`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           >
//             ❤️
//           </span>
//         ))}
//       </div>

//       {/* Main Animated Text */}
//       <h1 className="relative text-4xl md:text-6xl font-bold text-pink-700 animate-fade">
//         Welcome My Princess ✨
//       </h1>

//     </div>
//   );
// }

// export default WelcomeAnimation;
