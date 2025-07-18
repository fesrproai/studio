
"use client";

import { useEffect, useState } from 'react';

function SplashScreenLogo() {
  return (
    <div className="flex flex-col items-center justify-center">
       <div className="flex items-center gap-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-24 w-24 sm:h-32 sm:w-32 text-primary"
        >
           <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-1.13-1.24-1.86-2.81-2.11-4.49H16v-2h-5.01c.25-1.68.98-3.25 2.11-4.49.24-.27.39-.62.39-1.01C13.5 2.67 12.83 2 12 2z" />
        </svg>
        <h1 className="text-4xl sm:text-5xl font-bold font-headline text-primary">HematoGO</h1>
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
