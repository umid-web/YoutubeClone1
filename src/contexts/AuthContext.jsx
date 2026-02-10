import { useEffect, useState } from 'react';
import { 
  onAuthStateChangedListener,
  signInWithGoogle,
  signInWithGitHub,
  signInWithEmail,
  registerWithEmail,
  signOutUser
} from '../firebase';
import { AuthContext } from './auth-context';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign in with Google
  const googleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Error signing in with Google:", error);
      throw error;
    }
  };

  // Sign in with GitHub
  const githubSignIn = async () => {
    try {
      await signInWithGitHub();
    } catch (error) {
      console.error("Error signing in with GitHub:", error);
      throw error;
    }
  };

  // Sign in with email and password
  const emailSignIn = async (email, password) => {
    try {
      await signInWithEmail(email, password);
    } catch (error) {
      console.error("Error signing in with email:", error);
      throw error;
    }
  };

  // Register with email and password
  const emailRegister = async (email, password) => {
    try {
      await registerWithEmail(email, password);
    } catch (error) {
      console.error("Error registering with email:", error);
      throw error;
    }
  };

  // Sign out
  const logout = async () => {
    try {
      await signOutUser();
    } catch (error) {
      console.error("Error signing out:", error);
      throw error;
    }
  };

  // Set up auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener((user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    currentUser,
    loading,
    googleSignIn,
    githubSignIn,
    emailSignIn,
    emailRegister,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
