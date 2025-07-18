
"use client";

import { useEffect, useState } from 'react';

function SplashScreenLogo() {
  return (
    <div className="flex flex-col items-center justify-center">
       <div className="flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-24 w-24 sm:h-32 sm:w-32 text-primary"
        >
          <path
            fillRule="evenodd"
            d="M12.963 2.286a.75.75 0 00-1.071 0 26.226 26.226 0 00-5.858 6.854 27.838 27.838 0 00-3.32 9.426C2.25 21.015 4.885 24 8.25 24h7.5c3.365 0 6-2.985 5.513-5.434a27.838 27.838 0 00-3.32-9.426 26.226 26.226 0 00-5.858-6.854z"
            clipRule="evenodd"
          />
        </svg>
        <h1 className="text-4xl sm:text-5xl font-bold font-headline text-primary mt-3">HematoGO</h1>
       </div>
    </div>
  );
}


export function SplashScreen() {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isGone, setIsGone] = useState(false); // To set display: none after fade

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 2000); // Start fading after 2 seconds

    const removeTimer = setTimeout(() => {
      setIsGone(true); // Remove from layout after fade (2s + 0.5s)
    }, 2500);


    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (isGone) {
    return null; // Component is removed from DOM after this
  }

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ease-in-out
                  ${isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <div className="text-center">
        <SplashScreenLogo />
      </div>
      <div className="absolute bottom-10">
        <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    </div>
  );
}
