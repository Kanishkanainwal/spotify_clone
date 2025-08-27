import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'react-native';
import { AudioProvider } from './context/AudioContext';
import { AuthProvider } from './context/AuthContext';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <AuthProvider>
      <AudioProvider>
        <StatusBar barStyle="light-content" />
        <AppNavigator />
      </AudioProvider>
    </AuthProvider>
  );
}