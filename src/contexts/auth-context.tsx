
"use client";

import type { User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isFirebaseInitialized: boolean;
}

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  loading: true,
  isFirebaseInitialized: false 
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFirebaseInitialized, setIsFirebaseInitialized] = useState(false);

  useEffect(() => {
    // Check if Firebase config placeholders are still there
    if (
      auth.app.options.apiKey === "YOUR_API_KEY_HERE" ||
      auth.app.options.authDomain === "YOUR_AUTH_DOMAIN_HERE" ||
      auth.app.options.projectId === "YOUR_PROJECT_ID_HERE"
    ) {
      console.warn(
        "Firebase is not configured. Please update your Firebase credentials in src/lib/firebase.ts or ensure environment variables are set."
      );
      setLoading(false);
      setIsFirebaseInitialized(false);
      return;
    }
    setIsFirebaseInitialized(true);

    const unsubscribe = auth.onAuthStateChanged((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isFirebaseInitialized }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
