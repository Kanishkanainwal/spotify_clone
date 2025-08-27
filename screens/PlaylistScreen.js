import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { SongItem } from '../components';
import { songs } from '../utils/mockData';
import { globalStyles } from '../styles/themes';
import { COLORS, SPACING } from '../utils/constants';

export default function PlaylistScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { playlist } = route.params;

  const handleShufflePlay = () => {
    // Shuffle logic would go here
    const randomSong = songs[Math.floor(Math.random() * songs.length)];
    navigation.navigate('Player', { item: randomSong });
  };

  return (
    <ScrollView style={globalStyles.container}>
      <View style={styles.header}>
        <Image source={playlist.image} style={styles.coverImage} />
        
        <View style={styles.headerInfo}>
          <Text style={styles.title}>{playlist.title}</Text>
          <Text style={styles.description}>{playlist.description}</Text>
          
          <View style={styles.stats}>
            <Text style={styles.statText}>Spotify</Text>
            <Text style={styles.statText}>•</Text>
            <Text style={styles.statText}>{playlist.songs} songs</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity style={styles.shuffleButton} onPress={handleShufflePlay}>
          <Ionicons name="shuffle" size={24} color={COLORS.background} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.playButton}>
          <Ionicons name="play" size={30} color={COLORS.primary} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.songsList}>
        {songs.slice(0, 10).map((song, index) => (
          <SongItem 
            key={song.id} 
            song={song} 
            index={index}
            onPress={() => navigation.navigate('Player', { item: song })}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  coverImage: {
    width: 200,
    height: 200,
    borderRadius: 8,
    marginBottom: SPACING.md,
  },
  headerInfo: {
    alignItems: 'center',
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginHorizontal: SPACING.xs,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  shuffleButton: {
    backgroundColor: COLORS.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  playButton: {
    backgroundColor: COLORS.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  moreButton: {
    padding: SPACING.sm,
  },
  songsList: {
    marginBottom: SPACING.xl,
  },
});