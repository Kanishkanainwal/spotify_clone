import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { PlaylistCard } from '../components';
import { playlists, songs } from '../utils/mockData';
import { globalStyles } from '../styles/themes';
import { COLORS, SPACING } from '../utils/constants';

export default function SearchScreen() {
  const [searchText, setSearchText] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const navigation = useNavigation();
  
  const categories = [
    { id: 1, name: 'Podcasts', color: '#E13300' },
    { id: 2, name: 'Live Events', color: '#8400E7' },
    { id: 3, name: 'Made For You', color: '#1E3264' },
    { id: 4, name: 'New Releases', color: '#E8115B' },
    { id: 5, name: 'Pop', color: '#148A08' },
    { id: 6, name: 'Hip-Hop', color: '#503750' },
    { id: 7, name: 'Rock', color: '#BA5D07' },
    { id: 8, name: 'Summer', color: '#477D95' },
  ];

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchText.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchText.toLowerCase())
  );

  const filteredPlaylists = playlists.filter(playlist =>
    playlist.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={globalStyles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={24} color={COLORS.textSecondary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="What do you want to listen to?"
          placeholderTextColor={COLORS.textSecondary}
          value={searchText}
          onChangeText={setSearchText}
          onFocus={() => setIsSearching(true)}
          onBlur={() => !searchText && setIsSearching(false)}
        />
        {searchText ? (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Ionicons name="close-circle" size={24} color={COLORS.textSecondary} />
          </TouchableOpacity>
        ) : null}
      </View>
      
      {isSearching || searchText ? (
        <ScrollView>
          {filteredSongs.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Songs</Text>
              {filteredSongs.map(song => (
                <TouchableOpacity 
                  key={song.id} 
                  style={styles.songItem}
                  onPress={() => navigation.navigate('Player', { item: song })}
                >
                  <View style={styles.songInfo}>
                    <Text style={styles.songTitle}>{song.title}</Text>
                    <Text style={styles.songArtist}>{song.artist}</Text>
                  </View>
                  <Ionicons name="play-circle" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              ))}
            </>
          )}
          
          {filteredPlaylists.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Playlists</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {filteredPlaylists.map(playlist => (
                  <PlaylistCard 
                    key={playlist.id} 
                    item={playlist}
                    onPress={() => navigation.navigate('Player', { item: playlist })}
                    style={styles.playlistCard}
                  />
                ))}
              </ScrollView>
            </>
          )}
          
          {filteredSongs.length === 0 && filteredPlaylists.length === 0 && searchText && (
            <View style={styles.noResults}>
              <Ionicons name="search" size={48} color={COLORS.textSecondary} />
              <Text style={styles.noResultsText}>No results found for "{searchText}"</Text>
              <Text style={styles.noResultsSubtext}>Try searching for something else</Text>
            </View>
          )}
        </ScrollView>
      ) : (
        <ScrollView>
          <Text style={styles.sectionTitle}>Browse all</Text>
          <View style={styles.categoriesGrid}>
            {categories.map(category => (
              <TouchableOpacity 
                key={category.id} 
                style={[styles.categoryCard, { backgroundColor: category.color }]}
              >
                <Text style={styles.categoryText}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242424',
    borderRadius: 6,
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
    height: 48,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    height: 100,
    borderRadius: 6,
    marginBottom: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.sm,
  },
  categoryText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.sm,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    color: COLORS.text,
    fontSize: 16,
    marginBottom: 2,
  },
  songArtist: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  playlistCard: {
    marginRight: SPACING.md,
    width: 160,
  },
  noResults: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  noResultsText: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  noResultsSubtext: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});