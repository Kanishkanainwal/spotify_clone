import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudio } from '../../context/AudioContext';
import { COLORS, SPACING } from '../../utils/constants';

export default function SongItem({ song, index, isCurrent = false }) {
  const { playSound, isPlaying } = useAudio();

  const formatDuration = (millis) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handlePress = () => {
    playSound(song);
  };

  return (
    <TouchableOpacity 
      style={[styles.container, isCurrent && styles.currentContainer]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Text style={[styles.index, isCurrent && styles.currentText]}>
        {isCurrent && isPlaying ? '▶' : index + 1}
      </Text>
      
      <View style={styles.info}>
        <Text style={[styles.title, isCurrent && styles.currentText]} numberOfLines={1}>
          {song.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {song.artist}
        </Text>
      </View>
      
      <Text style={[styles.duration, isCurrent && styles.currentText]}>
        {formatDuration(song.duration)}
      </Text>
      
      <TouchableOpacity style={styles.moreButton}>
        <Ionicons name="ellipsis-horizontal" size={20} color={COLORS.textSecondary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  currentContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  index: {
    color: COLORS.textSecondary,
    width: 24,
    textAlign: 'center',
    marginRight: SPACING.md,
    fontSize: 14,
  },
  currentText: {
    color: COLORS.primary,
  },
  info: {
    flex: 1,
    marginRight: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: 16,
    marginBottom: 2,
  },
  artist: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  duration: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginRight: SPACING.md,
  },
  moreButton: {
    padding: SPACING.xs,
  },
});