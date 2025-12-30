import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { ClubhouseColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HomeScreen() {
  const upcomingRooms = [
    { id: 1, title: 'Tech Talk', host: '@techguy', time: '2:00 PM', listeners: 24 },
    { id: 2, title: 'Business Insights', host: '@bizexpert', time: '4:00 PM', listeners: 18 },
    { id: 3, title: 'Culture & Arts', host: '@culture', time: '6:00 PM', listeners: 31 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* American Flag Header */}
      <View style={styles.flagHeader}>
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Home</Text>
          <TouchableOpacity style={styles.createButton}>
            <IconSymbol name="plus.circle.fill" size={28} color={ClubhouseColors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Rooms</Text>
          {upcomingRooms.map((room) => (
            <TouchableOpacity key={room.id} style={styles.roomCard}>
              <View style={styles.roomHeader}>
                <View style={styles.roomAvatar}>
                  <Text style={styles.roomAvatarText}>{room.title.charAt(0)}</Text>
                </View>
                <View style={styles.roomInfo}>
                  <Text style={styles.roomTitle}>{room.title}</Text>
                  <Text style={styles.roomHost}>{room.host}</Text>
                </View>
                <View style={styles.roomTime}>
                  <Text style={styles.roomTimeText}>{room.time}</Text>
                </View>
              </View>
              <View style={styles.roomFooter}>
                <View style={styles.listenersBadge}>
                  <IconSymbol name="person.2.fill" size={14} color={ClubhouseColors.textSecondary} />
                  <Text style={styles.listenersText}>{room.listeners} listening</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Now</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.trendingScroll}>
            {['Technology', 'Business', 'Politics', 'Culture', 'Sports'].map((topic, index) => (
              <TouchableOpacity key={index} style={styles.trendingChip}>
                <Text style={styles.trendingChipText}>#{topic}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggested for You</Text>
          <View style={styles.suggestedList}>
            {[1, 2, 3].map((item) => (
              <TouchableOpacity key={item} style={styles.suggestedItem}>
                <View style={styles.suggestedAvatar} />
                <View style={styles.suggestedInfo}>
                  <Text style={styles.suggestedName}>Room Title {item}</Text>
                  <Text style={styles.suggestedHost}>@host{item}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ClubhouseColors.background,
  },
  flagHeader: {
    height: 60,
    flexDirection: 'row',
  },
  flagStripe: {
    flex: 1,
    backgroundColor: ClubhouseColors.americanRed,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: ClubhouseColors.text,
  },
  createButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 16,
  },
  roomCard: {
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  roomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  roomAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: ClubhouseColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roomAvatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: ClubhouseColors.text,
  },
  roomInfo: {
    flex: 1,
  },
  roomTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 4,
  },
  roomHost: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
  },
  roomTime: {
    backgroundColor: ClubhouseColors.surfaceElevated,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  roomTimeText: {
    fontSize: 12,
    fontWeight: '600',
    color: ClubhouseColors.primary,
  },
  roomFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listenersBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  listenersText: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
  },
  trendingScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  trendingChip: {
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 12,
  },
  trendingChipText: {
    fontSize: 16,
    fontWeight: '600',
    color: ClubhouseColors.text,
  },
  suggestedList: {
    gap: 16,
  },
  suggestedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  suggestedAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: ClubhouseColors.secondary,
  },
  suggestedInfo: {
    flex: 1,
  },
  suggestedName: {
    fontSize: 16,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 4,
  },
  suggestedHost: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
  },
});
