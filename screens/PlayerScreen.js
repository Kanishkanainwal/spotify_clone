import React, { useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Slider, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useAudio } from '../context/AudioContext';
import { globalStyles } from '../styles/themes';
import { COLORS, SPACING } from '../utils/constants';

export default function PlayerScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { item } = route.params;
  const { 
    currentTrack, 
    isPlaying, 
    position, 
    duration, 
    playSound, 
    pauseSound, 
    resumeSound, 
    seekToPosition 
  } = useAudio();

  useEffect(() => {
    if (item && (!currentTrack || currentTrack.id !== item.id)) {
      playSound(item);
    }
  }, [item]);

  const formatTime = (millis) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      pauseSound();
    } else {
      resumeSound();
    }
  };

  const handleSeek = (value) => {
    seekToPosition(value);
  };

  return (
    <View style={[globalStyles.container, styles.container]}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-down" size={30} color={COLORS.text} />
      </TouchableOpacity>

      <Image source={item.image} style={styles.albumArt} />
      
      <View style={styles.songInfo}>
        <Text style={styles.songTitle}>{item.title}</Text>
        <Text style={styles.artist}>{item.artist || 'Unknown Artist'}</Text>
      </View>

      <View style={styles.progressContainer}>
        <Slider
          style={styles.progressBar}
          minimumValue={0}
          maximumValue={duration}
          value={position}
          onSlidingComplete={handleSeek}
          minimumTrackTintColor={COLORS.text}
          maximumTrackTintColor={COLORS.textSecondary}
          thumbTintColor={COLORS.text}
        />
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(position)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity>
          <Ionicons name="shuffle" size={28} color={COLORS.textSecondary} />
        </TouchableOpacity>
        
        <TouchableOpacity>
          <Ionicons name="play-skip-back" size={32} color={COLORS.text} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.playButton}
          onPress={handlePlayPause}
        >
          <Ionicons 
            name={isPlaying ? "pause" : "play"} 
            size={36} 
            color={COLORS.background} 
          />
        </TouchableOpacity>
        
        <TouchableOpacity>
          <Ionicons name="play-skip-forward" size={32} color={COLORS.text} />
        </TouchableOpacity>
        
        <TouchableOpacity>
          <Ionicons name="repeat" size={28} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity>
          <Ionicons name="list" size={28} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="phone-portrait-outline" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: SPACING.xl,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: SPACING.xl,
  },
  albumArt: {
    width: 300,
    height: 300,
    borderRadius: 8,
    marginBottom: SPACING.xl,
  },
  songInfo: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
    width: '100%',
  },
  songTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  artist: {
    color: COLORS.textSecondary,
    fontSize: 18,
  },
  progressContainer: {
    width: '100%',
    marginBottom: SPACING.xl,
  },
  progressBar: {
    width: '100%',
    height: 40,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: -10,
  },
  timeText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  playButton: {
    backgroundColor: COLORS.text,
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: SPACING.xl,
  },
});