import React, { createContext, useContext, useReducer } from 'react';
import { Audio } from 'expo-av';

const AudioContext = createContext();

const audioReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_TRACK':
      return { ...state, currentTrack: action.payload };
    case 'SET_IS_PLAYING':
      return { ...state, isPlaying: action.payload };
    case 'SET_POSITION':
      return { ...state, position: action.payload };
    case 'SET_DURATION':
      return { ...state, duration: action.payload };
    case 'SET_PLAYLIST':
      return { ...state, playlist: action.payload };
    case 'SET_VOLUME':
      return { ...state, volume: action.payload };
    default:
      return state;
  }
};

const initialState = {
  currentTrack: null,
  isPlaying: false,
  position: 0,
  duration: 0,
  playlist: [],
  volume: 0.8,
  sound: null,
};

export const AudioProvider = ({ children }) => {
  const [state, dispatch] = useReducer(audioReducer, initialState);

  const playSound = async (track) => {
    try {
      if (state.sound) {
        await state.sound.unloadAsync();
      }

      const { sound } = await Audio.Sound.createAsync(
        track.audio || require('../assets/sample-audio.mp3'),
        { shouldPlay: true, volume: state.volume }
      );

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded) {
          dispatch({ type: 'SET_POSITION', payload: status.positionMillis });
          dispatch({ type: 'SET_DURATION', payload: status.durationMillis });
          dispatch({ type: 'SET_IS_PLAYING', payload: status.isPlaying });
        }
      });

      dispatch({ type: 'SET_CURRENT_TRACK', payload: track });
      dispatch({ type: 'SET_IS_PLAYING', payload: true });
      dispatch({ type: 'SET_SOUND', payload: sound });
      
      await sound.playAsync();
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  };

  const pauseSound = async () => {
    if (state.sound) {
      await state.sound.pauseAsync();
      dispatch({ type: 'SET_IS_PLAYING', payload: false });
    }
  };

  const resumeSound = async () => {
    if (state.sound) {
      await state.sound.playAsync();
      dispatch({ type: 'SET_IS_PLAYING', payload: true });
    }
  };

  const seekToPosition = async (position) => {
    if (state.sound) {
      await state.sound.setPositionAsync(position);
      dispatch({ type: 'SET_POSITION', payload: position });
    }
  };

  const setVolume = async (volume) => {
    if (state.sound) {
      await state.sound.setVolumeAsync(volume);
    }
    dispatch({ type: 'SET_VOLUME', payload: volume });
  };

  const value = {
    ...state,
    playSound,
    pauseSound,
    resumeSound,
    seekToPosition,
    setVolume,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};