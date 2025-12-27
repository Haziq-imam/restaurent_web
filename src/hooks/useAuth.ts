import { useState, useEffect } from 'react';
import { auth } from '../config/firebase';

// Template: Define User type (Firebase User type is not directly exportable in v9+)
type FirebaseUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  [key: string]: any;
};

export const useAuth = () => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if auth is properly initialized
    if (!auth || typeof auth.onAuthStateChanged !== 'function') {
      setLoading(false);
      return;
    }

    try {
      const unsubscribe = auth.onAuthStateChanged((currentUser: any) => {
        setUser(currentUser);
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (error) {
      console.warn('Auth state change error:', error);
      setLoading(false);
    }
  }, []);

  return { user, loading };
};

