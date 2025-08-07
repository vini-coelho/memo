"use client";
import { createContext, ReactNode, useEffect, useState } from 'react';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, User } from 'firebase/auth';
import { auth, provider } from '../services/firebase';

interface AuthContextData {
  user?: User;
  isLoading: boolean;
  signInWithGoogle: () => Promise<User | null>;
  signUpWithEmail: (email: string, password: string) => Promise<User | null>;
  signInWithEmail: (email: string, password: string) => Promise<User | null>;
}

export const AuthContext = createContext({} as AuthContextData);

interface Props {
  children: ReactNode;
}

export function AuthContextProvider({ children }: Props) {
  const [user, setUser] = useState<User | undefined>();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
      }
      setIsLoading(false);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  async function signInWithGoogle() {
    try {
      setIsLoading(true);
      const userCredential = await signInWithPopup(auth, provider);
      if (!userCredential.user) {
        throw new Error('No user returned from sign-in');
      }
      return userCredential.user;
    } catch (error) {
      console.error('Error signing in with Google:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }

  async function signInWithEmail(email: string, password: string) {
    try {
      setIsLoading(true);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      console.error('Error signing in with email:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }

  async function signUpWithEmail(email: string, password: string) {
    try {
      setIsLoading(true);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      console.error('Error signing up with email:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthContext.Provider value={{ user, signInWithGoogle, signInWithEmail, signUpWithEmail, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
