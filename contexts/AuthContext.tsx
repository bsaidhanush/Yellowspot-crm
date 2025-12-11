// src/contexts/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  AuthError
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider, firebaseConfig } from '../firebaseConfig';
import { UserProfile } from '../types';

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginAsDemo: () => Promise<void>;
  logout: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    // SAFETY CHECK:
    // If we are using the placeholder API key, do not attempt to connect to Firebase Auth listener.
    // This prevents "auth/api-key-not-valid" errors in the console on app load.
    const isInvalidConfig = firebaseConfig.apiKey.includes("PLACEHOLDER");
    if (isInvalidConfig) {
      // If we are in demo mode, we are "logged in" virtually. 
      // If not, we are just waiting for the user to click "Demo Mode".
      // In either case, stop loading so the UI renders.
      setLoading(false);
      return; 
    }

    // If we are in demo mode (and config was valid but user chose demo), skip firebase listener
    if (isDemoMode) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      
      if (user) {
        try {
          // Fetch user profile from Firestore
          const userDocRef = doc(db, 'users', user.uid);
          const userDoc = await getDoc(userDocRef);
          
          if (userDoc.exists()) {
            setUserProfile(userDoc.data() as UserProfile);
          } else {
            // Create default profile if it doesn't exist (e.g. first google login)
            const newProfile: UserProfile = {
              uid: user.uid,
              email: user.email || '',
              displayName: user.displayName || 'User',
              role: 'sales', // Default role
              photoURL: user.photoURL || undefined
            };
            await setDoc(userDocRef, newProfile);
            setUserProfile(newProfile);
          }
        } catch (err) {
          console.error("Error fetching user profile:", err);
          // Fallback minimal profile so app doesn't crash
          setUserProfile({
            uid: user.uid,
            email: user.email || '',
            role: 'sales'
          });
        }
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, [isDemoMode]);

  const loginWithEmail = async (email: string, pass: string) => {
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (err: any) {
      setError(err.message || 'Failed to login');
      throw err;
    }
  };

  const loginWithGoogle = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      setError(err.message || 'Failed to login with Google');
      throw err;
    }
  };

  const loginAsDemo = async () => {
    setIsDemoMode(true);
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const demoUser = {
      uid: 'demo-user-123',
      email: 'demo@yellowspot.com',
      displayName: 'Demo User',
      emailVerified: true,
      isAnonymous: false,
      metadata: {},
      providerData: [],
      refreshToken: '',
      tenantId: null,
      delete: async () => {},
      getIdToken: async () => 'demo-token',
      getIdTokenResult: async () => ({
        token: 'demo-token',
        signInProvider: 'custom',
        expirationTime: '0',
        authTime: '0',
        issuedAtTime: '0',
        claims: {}
      }),
      reload: async () => {},
      toJSON: () => ({}),
      photoURL: null,
      phoneNumber: null
    } as unknown as User;

    setCurrentUser(demoUser);
    setUserProfile({
      uid: 'demo-user-123',
      email: 'demo@yellowspot.com',
      displayName: 'Demo User',
      role: 'admin'
    });
    setLoading(false);
  };

  const logout = async () => {
    try {
      if (isDemoMode) {
        setIsDemoMode(false);
        setCurrentUser(null);
        setUserProfile(null);
      } else {
        await signOut(auth);
      }
    } catch (err: any) {
      console.error(err);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      userProfile, 
      loading, 
      loginWithEmail, 
      loginWithGoogle, 
      loginAsDemo,
      logout,
      error
    }}>
      {children}
    </AuthContext.Provider>
  );
};