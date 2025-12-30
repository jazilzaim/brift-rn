import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { ClubhouseColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');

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

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <IconSymbol name="magnifyingglass" size={20} color={ClubhouseColors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search operations, agents, channels..."
            placeholderTextColor={ClubhouseColors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
        </View>

        <ScrollView style={styles.resultsContainer}>
          <Text style={styles.sectionTitle}>Active Channels</Text>
          <View style={styles.topicList}>
            {['Surveillance', 'Tactical', 'Intelligence', 'Operations', 'Briefing'].map((topic, index) => (
              <TouchableOpacity key={index} style={styles.topicItem}>
                <Text style={styles.topicText}>#{topic}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Field Agents</Text>
          <View style={styles.peopleList}>
            {[1, 2, 3].map((item) => (
              <TouchableOpacity key={item} style={styles.personItem}>
                <View style={styles.avatar} />
                <View style={styles.personInfo}>
                  <Text style={styles.personName}>Agent {item.toString().padStart(2, '0')}</Text>
                  <Text style={styles.personHandle}>@agent{item.toString().padStart(2, '0')}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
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
    padding: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: ClubhouseColors.text,
  },
  resultsContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 16,
  },
  topicList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  topicItem: {
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  topicText: {
    color: ClubhouseColors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  peopleList: {
    gap: 16,
  },
  personItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: ClubhouseColors.primary,
  },
  personInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 16,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 4,
  },
  personHandle: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
  },
});

