import React, { createContext, useContext, useReducer } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'SIGN_IN':
      return { ...state, isSignedIn: true, user: action.payload };
    case 'SIGN_OUT':
      return { ...state, isSignedIn: false, user: null };
    default:
      return state;
  }
};

const initialState = {
  isSignedIn: false,
  user: null,
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const signIn = (userData) => {
    dispatch({ type: 'SIGN_IN', payload: userData });
  };

  const signOut = () => {
    dispatch({ type: 'SIGN_OUT' });
  };

  const value = {
    ...state,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};