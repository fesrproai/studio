
"use client";

import { useEffect, useState } from 'react';

// Using an inline SVG for the logo, similar to AppLogo in page.tsx
function SplashScreenLogo() {
  return (
    <div className="flex flex-col items-center justify-center">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="h-24 w-24 sm:h-32 sm:w-32 text-primary">
        <path fill="currentColor" d="M32,7A25,25 0 0,0 7,32C7,45.8 19.575,59.65 32,59.65C44.425,59.65 57,45.8 57,32A25,25 0 0,0 32,7Z"/>
        <circle cx="32" cy="33" r="12" fill="#FFFFFF"/>
        <circle cx="32" cy="33" r="7" fill="#4A4A4A" fillOpacity="0.3"/>
      </svg>
      <h1 className="text-4xl sm:text-5xl font-bold font-headline text-primary mt-3">HematoGO</h1>
      <p className="text-lg sm:text-xl text-muted-foreground mt-1">Guía de Hematología</p>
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
