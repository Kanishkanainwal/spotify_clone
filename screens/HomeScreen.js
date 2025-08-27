import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { playlists, recentlyPlayed } from '../utils/mockData';
import PlaylistCard from '../components/playlist/PlaylistCard';
import { globalStyles } from '../styles/themes';
import { COLORS, SPACING } from '../utils/constants';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={globalStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Good evening</Text>
        
        <View style={styles.quickAccess}>
          {recentlyPlayed.slice(0, 6).map(item => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.quickAccessItem}
              onPress={() => navigation.navigate('Player', { item })}
            >
              <Image source={item.image} style={styles.quickAccessImage} />
              <Text style={styles.quickAccessText} numberOfLines={1}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recently played</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {recentlyPlayed.map(item => (
            <PlaylistCard 
              key={item.id} 
              item={item}
              onPress={() => navigation.navigate('Player', { item })}
              style={styles.playlistCard}
            />
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Made for you</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {playlists.map(item => (
            <PlaylistCard 
              key={item.id} 
              item={item}
              onPress={() => navigation.navigate('Player', { item })}
              style={styles.playlistCard}
            />
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Popular playlists</Text>
        <View style={styles.verticalList}>
          {playlists.slice(0, 3).map(item => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.listItem}
              onPress={() => navigation.navigate('Player', { item })}
            >
              <Image source={item.image} style={styles.listImage} />
              <View style={styles.listText}>
                <Text style={styles.listTitle}>{item.title}</Text>
                <Text style={styles.listSubtitle}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
  quickAccess: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAccessItem: {
    width: '48%',
    height: 60,
    backgroundColor: COLORS.card,
    borderRadius: 4,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  quickAccessImage: {
    width: 60,
    height: 60,
  },
  quickAccessText: {
    color: COLORS.text,
    fontWeight: '600',
    marginLeft: SPACING.sm,
    flex: 1,
  },
  horizontalScroll: {
    marginHorizontal: -SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  playlistCard: {
    marginRight: SPACING.md,
    width: 160,
  },
  verticalList: {
    marginBottom: SPACING.xl,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  listImage: {
    width: 60,
    height: 60,
    borderRadius: 4,
  },
  listText: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  listTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  listSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});