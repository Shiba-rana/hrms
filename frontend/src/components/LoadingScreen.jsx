import React, { useEffect, useState } from "react";

const LoadingScreen = ({ onFinished }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fading out after 1 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1000);

    // Call onFinished to unmount/completely remove component after fade out animation (500ms)
    const finishTimer = setTimeout(() => {
      if (onFinished) onFinished();
    }, 1300);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinished]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ease-out ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,125,18,0.15)_0%,transparent_65%)] pointer-events-none"></div>

      <div className="relative flex flex-col items-center gap-6 z-10">
        {/* Logo Container with glowing ring */}
        <div className="relative">
          {/* Outer rotating ring */}
          <div 
            className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#0f7d12]/30 via-transparent to-[#0f7d12]/40 opacity-70 animate-spin" 
            style={{ animationDuration: "6s" }}
          ></div>
          <div 
            className="absolute -inset-4 rounded-full bg-gradient-to-bl from-transparent via-[#0f7d12]/20 to-transparent opacity-50 animate-reverse-spin" 
            style={{ animationDuration: "8s" }}
          ></div>

          {/* Logo with pulsing scale & drop-shadow */}
          <img
            src="/HR_logo.png"
            alt="HR Logo"
            className="h-10 md:h-20 w-auto relative z-10 animate-pulse-slow object-contain rounded-full"
          />
        </div>

        {/* Loading Text & Progress Bar */}
        <div className="flex flex-col items-center gap-2 mt-4">
          <span className="text-zinc-400 font-poppins text-xs tracking-[0.22em] uppercase font-light animate-pulse">
            Welcome to HRMS
          </span>
          {/* Sleek slim progress bar */}
          <div className="w-40 h-[2px] bg-zinc-800 rounded-full overflow-hidden mt-1">
            <div className="h-full bg-gradient-to-r from-[#0f7d12] to-[#71d673] rounded-full animate-loading-bar"></div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(15,125,18,0.25)); }
          50% { transform: scale(1.06); filter: drop-shadow(0 0 35px rgba(15,125,18,0.45)); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-reverse-spin {
          animation: reverse-spin 8s linear infinite;
        }
        @keyframes loading-bar {
          0% { width: 0%; transform: translateX(-10%); }
          50% { width: 70%; transform: translateX(10%); }
          100% { width: 100%; transform: translateX(0); }
        }
        .animate-loading-bar {
          animation: loading-bar 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
