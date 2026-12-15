import React from 'react';
import type { ColorValue } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const tab = (title: string, active: IconName, inactive: IconName) => ({
  title,
  tabBarIcon: ({ color, focused, size }: { color: ColorValue; focused: boolean; size: number }) => (
    <Ionicons name={focused ? active : inactive} size={size} color={color as string} />
  ),
});

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontWeight: '600', fontSize: 12 },
        tabBarStyle: { height: 64, paddingBottom: 8, paddingTop: 6, backgroundColor: colors.card, borderTopColor: colors.border },
      }}
    >
      <Tabs.Screen name="index" options={tab('Home', 'home', 'home-outline')} />
      <Tabs.Screen name="learn" options={tab('Learn', 'book', 'book-outline')} />
      <Tabs.Screen name="speak" options={tab('Speak', 'mic', 'mic-outline')} />
      <Tabs.Screen name="quiz" options={tab('Quiz', 'help-circle', 'help-circle-outline')} />
      <Tabs.Screen name="profile" options={tab('Profile', 'person', 'person-outline')} />
    </Tabs>
  );
}
