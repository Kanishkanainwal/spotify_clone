import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '../../utils/constants';

export default function PlaylistCard({ item, onPress, style }) {
  return (
    <TouchableOpacity 
      style={[styles.container, style]}
      onPress={onPress}
    >
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 8,
    marginBottom: SPACING.sm,
  },
  title: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
});