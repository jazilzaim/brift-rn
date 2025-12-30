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

export default function NotificationsScreen() {
  const notifications = [
    { id: 1, type: 'operation', message: 'You were assigned to Operation Alpha', time: '2h ago' },
    { id: 2, type: 'briefing', message: 'New briefing available: Surveillance Detail', time: '5h ago' },
    { id: 3, type: 'mention', message: '@supervisor mentioned you in Tactical Channel', time: '1d ago' },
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

      <View style={styles.content}>
        <Text style={styles.title}>Notifications</Text>

        <ScrollView style={styles.notificationsList}>
          {notifications.map((notification) => (
            <TouchableOpacity key={notification.id} style={styles.notificationItem}>
              <View style={styles.iconContainer}>
                <IconSymbol
                  name={
                    notification.type === 'operation'
                      ? 'shield.lefthalf.filled'
                      : notification.type === 'briefing'
                      ? 'doc.text'
                      : 'at'
                  }
                  size={24}
                  color={ClubhouseColors.primary}
                />
              </View>
              <View style={styles.notificationContent}>
                <Text style={styles.notificationMessage}>{notification.message}</Text>
                <Text style={styles.notificationTime}>{notification.time}</Text>
              </View>
            </TouchableOpacity>
          ))}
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
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: ClubhouseColors.text,
    marginBottom: 24,
  },
  notificationsList: {
    flex: 1,
  },
  notificationItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: ClubhouseColors.border,
    gap: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: ClubhouseColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationContent: {
    flex: 1,
  },
  notificationMessage: {
    fontSize: 16,
    color: ClubhouseColors.text,
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
  },
});

