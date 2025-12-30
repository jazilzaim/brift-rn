import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ClubhouseColors } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: ClubhouseColors.primary,
        tabBarInactiveTintColor: ClubhouseColors.textTertiary,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: ClubhouseColors.background,
          borderTopColor: ClubhouseColors.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 88,
        },
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <IconSymbol size={size || 24} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="suspects"
        options={{
          title: 'Suspects',
          tabBarIcon: ({ color, size }) => <IconSymbol size={size || 24} name="person.fill.questionmark" color={color} />,
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'AI Analysis',
          tabBarIcon: ({ color, size }) => <IconSymbol size={size || 24} name="brain" color={color} />,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarIcon: ({ color, size }) => <IconSymbol size={size || 24} name="bell.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <IconSymbol size={size || 24} name="person.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
