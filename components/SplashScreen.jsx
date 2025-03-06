// app/components/SplashScreen.jsx
"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [showSplash, setShowSplash] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if the user is on a mobile device
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    setIsMobile(isMobileDevice);

    // Check if the user has seen the splash screen before
    const hasSeenSplash = localStorage.getItem("hasSeenSplash");
    if (!hasSeenSplash) {
      setShowSplash(true);
      localStorage.setItem("hasSeenSplash", "true");
    }
  }, []);

  useEffect(() => {
    if (showSplash) {
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 2000); // 2 seconds

      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm transition-opacity duration-500 ${
        showSplash ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <video autoPlay muted className="w-full h-full object-cover opacity-80">
        <source
          src={isMobile ? "/splash-video-mobile.webm" : "/rclogosped1.6.mp4"}
          type="video/webm"
        />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
