import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { PlaylistCard, SongItem } from '../components';
import { playlists, songs } from '../utils/mockData';
import { globalStyles } from '../styles/themes';
import { COLORS, SPACING } from '../utils/constants';

export default function LibraryScreen() {
  const [selectedFilter, setSelectedFilter] = useState('Playlists');
  const navigation = useNavigation();
  
  const filters = ['Playlists', 'Artists', 'Albums'];
  
  const userPlaylists = [
    { id: 1, title: 'Liked Songs', songs: 125, color: '#2D46B9', image: require('../assets/images/mix1.jpg') },
    { id: 2, title: 'Discover Weekly', songs: 30, color: '#1E3264', image: require('../assets/images/discover.jpg') },
    { id: 3, title: 'Release Radar', songs: 30, color: '#8D67AB', image: require('../assets/images/releases.jpg') },
    { id: 4, title: 'Chill Mix', songs: 50, color: '#E8115B', image: require('../assets/images/top-hits.jpg') },
    { id: 5, title: 'Rock Classics', songs: 75, color: '#148A08', image: require('../assets/images/chill.jpg') },
  ];

  const recentlyPlayed = songs.slice(0, 5);

  return (
    <View style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Library</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="search" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="add" size={30} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
        {filters.map(filter => (
          <TouchableOpacity 
            key={filter}
            style={[
              styles.filterButton,
              selectedFilter === filter && styles.filterButtonActive
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === filter && styles.filterTextActive
            ]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <ScrollView style={styles.contentScroll}>
        {selectedFilter === 'Playlists' && (
          <>
            <Text style={styles.sectionTitle}>Playlists</Text>
            {userPlaylists.map(playlist => (
              <TouchableOpacity 
                key={playlist.id} 
                style={styles.playlistItem}
                onPress={() => navigation.navigate('Player', { item: playlist })}
              >
                <View style={[styles.playlistImage, { backgroundColor: playlist.color }]}>
                  <Ionicons name="musical-notes" size={24} color={COLORS.text} />
                </View>
                <View style={styles.playlistInfo}>
                  <Text style={styles.playlistTitle}>{playlist.title}</Text>
                  <Text style={styles.playlistDetails}>{playlist.songs} songs</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}
        
        {selectedFilter === 'Artists' && (
          <>
            <Text style={styles.sectionTitle}>Artists</Text>
            {Array.from(new Set(songs.map(song => song.artist))).slice(0, 5).map((artist, index) => (
              <TouchableOpacity key={index} style={styles.artistItem}>
                <View style={styles.artistImage}>
                  <Ionicons name="person" size={24} color={COLORS.text} />
                </View>
                <Text style={styles.artistName}>{artist}</Text>
              </TouchableOpacity>
            ))}
          </>
        )}
        
        {selectedFilter === 'Albums' && (
          <>
            <Text style={styles.sectionTitle}>Recently played</Text>
            {recentlyPlayed.map(song => (
              <SongItem 
                key={song.id} 
                song={song} 
                index={songs.indexOf(song)}
                onPress={() => navigation.navigate('Player', { item: song })}
              />
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: SPACING.md,
    padding: SPACING.xs,
  },
  filterScroll: {
    marginBottom: SPACING.lg,
    maxHeight: 40,
  },
  filterButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: '#242424',
    marginRight: SPACING.sm,
  },
  filterButtonActive: {
    backgroundColor: '#333333',
  },
  filterText: {
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  filterTextActive: {
    color: COLORS.text,
  },
  contentScroll: {
    flex: 1,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
    marginTop: SPACING.lg,
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  playlistImage: {
    width: 60,
    height: 60,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playlistInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  playlistTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  playlistDetails: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  artistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  artistImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  artistName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
});