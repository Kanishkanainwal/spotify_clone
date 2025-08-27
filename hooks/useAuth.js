import { useState } from 'react';

export const useAuth = () => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [user, setUser] = useState(null);

  const signIn = (userData) => {
    setIsSignedIn(true);
    setUser(userData);
  };

  const signOut = () => {
    setIsSignedIn(false);
    setUser(null);
  };

  return {
    isSignedIn,
    user,
    signIn,
    signOut,
  };
};