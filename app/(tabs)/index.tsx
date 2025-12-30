import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ClubhouseColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HomeScreen() {
  const router = useRouter();
  const activeOperations = [
    { id: 1, title: 'Operation Alpha', host: '@agent01', time: '14:00', agents: 8 },
    { id: 2, title: 'Surveillance Detail', host: '@agent05', time: '16:00', agents: 5 },
    { id: 3, title: 'Tactical Briefing', host: '@supervisor', time: '18:00', agents: 12 },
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
          <Text style={styles.title}>Operations Center</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.quickActionCard}
          onPress={() => router.push('/(tabs)/suspects')}
        >
          <IconSymbol name="person.fill.questionmark" size={32} color={ClubhouseColors.primary} />
          <View style={styles.quickActionContent}>
            <Text style={styles.quickActionTitle}>Suspect Records</Text>
            <Text style={styles.quickActionSubtitle}>
              Input and analyze suspect data for pattern detection
            </Text>
          </View>
          <IconSymbol name="chevron.right" size={20} color={ClubhouseColors.textTertiary} />
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Operations</Text>
          {activeOperations.map((operation) => (
            <TouchableOpacity key={operation.id} style={styles.roomCard}>
              <View style={styles.roomHeader}>
                <View style={styles.roomAvatar}>
                  <Text style={styles.roomAvatarText}>{operation.title.charAt(0)}</Text>
                </View>
                <View style={styles.roomInfo}>
                  <Text style={styles.roomTitle}>{operation.title}</Text>
                  <Text style={styles.roomHost}>{operation.host}</Text>
                </View>
                <View style={styles.roomTime}>
                  <Text style={styles.roomTimeText}>{operation.time}</Text>
                </View>
              </View>
              <View style={styles.roomFooter}>
                <View style={styles.listenersBadge}>
                  <IconSymbol name="person.2.fill" size={14} color={ClubhouseColors.textSecondary} />
                  <Text style={styles.listenersText}>{operation.agents} agents</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Channels</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.trendingScroll}>
            {['Surveillance', 'Tactical', 'Intelligence', 'Operations', 'Briefing'].map((topic, index) => (
              <TouchableOpacity key={index} style={styles.trendingChip}>
                <Text style={styles.trendingChipText}>#{topic}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Operations</Text>
          <View style={styles.suggestedList}>
            {[1, 2, 3].map((item) => (
              <TouchableOpacity key={item} style={styles.suggestedItem}>
                <View style={styles.suggestedAvatar} />
                <View style={styles.suggestedInfo}>
                  <Text style={styles.suggestedName}>Operation {String.fromCharCode(64 + item)}</Text>
                  <Text style={styles.suggestedHost}>@agent{item.toString().padStart(2, '0')}</Text>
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
  quickActionCard: {
    flexDirection: 'row',
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
    gap: 16,
  },
  quickActionContent: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
    lineHeight: 20,
  },
});
