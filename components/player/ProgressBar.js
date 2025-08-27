import React from 'react';
import { View, Text, Slider, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../../utils/constants';

export default function ProgressBar({ position, duration, onSlidingComplete }) {
  const formatTime = (millis) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <View style={styles.container}>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={duration}
        value={position}
        onSlidingComplete={onSlidingComplete}
        minimumTrackTintColor={COLORS.text}
        maximumTrackTintColor={COLORS.textSecondary}
        thumbTintColor={COLORS.text}
      />
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{formatTime(position)}</Text>
        <Text style={styles.timeText}>{formatTime(duration)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: SPACING.lg,
  },
  slider: {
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
});