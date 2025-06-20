
"use client";

import type { ReactNode } from 'react';
import React, { createContext, useContext, useEffect, useState } from 'react';

export type FontSize = "sm" | "base" | "lg";

interface FontSizeProviderState {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
}

const FontSizeContext = createContext<FontSizeProviderState | undefined>(undefined);

export function FontSizeProvider({ children }: { children: ReactNode }) {
  const [fontSize, setFontSizeState] = useState<FontSize>('base'); // Default font size

  useEffect(() => {
    // This effect runs only on the client
    const storedFontSize = localStorage.getItem("hematogo-font-size") as FontSize | null;
    if (storedFontSize && ["sm", "base", "lg"].includes(storedFontSize)) {
      setFontSizeState(storedFontSize);
    }
  }, []);

  useEffect(() => {
    // This effect runs only on the client after fontSize state is determined
    // Remove any existing font size classes before adding the new one
    document.documentElement.classList.remove('font-size-sm', 'font-size-base', 'font-size-lg');
    // Add the current font size class
    document.documentElement.classList.add(`font-size-${fontSize}`);
    // Store the preference in localStorage
    localStorage.setItem("hematogo-font-size", fontSize);
  }, [fontSize]);

  return (
    <FontSizeContext.Provider value={{ fontSize, setFontSize: setFontSizeState }}>
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  const context = useContext(FontSizeContext);
  if (context === undefined) {
    throw new Error("useFontSize must be used within a FontSizeProvider");
  }
  return context;
}
