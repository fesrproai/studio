
"use client";

import Image from 'next/image';
import { useEffect, useState } from 'react';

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
        <Image
          src="https://placehold.co/250x150.png" // Replace with your actual logo path in /public
          alt="HematoGO Logo"
          width={250} 
          height={150} 
          priority // Prioritize loading the logo
          className="mx-auto mb-4"
          data-ai-hint="hematology app logo" // For your reference
        />
        {/* You can add the text "HematoGO" here if it's not part of your image, or style it separately */}
        {/* <h1 className="text-4xl font-bold font-headline text-primary">HematoGO</h1> */}
        {/* <p className="text-lg text-muted-foreground">Cargando...</p> */}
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
