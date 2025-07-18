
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
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-12.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-5z"
                  transform="scale(1.2) translate(-2, -2)" />
            <path d="M12,4c-3.14,1.84-5,5.2-5,9.19C7,17.18,9.82,20,12,20s5-2.82,5-6.81C17,9.2,15.14,5.84,12,4z" opacity="0.6"/>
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
