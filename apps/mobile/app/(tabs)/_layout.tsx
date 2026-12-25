import type { ComponentType } from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/context/AuthContext';

const TabsNav = Tabs as unknown as ComponentType<Record<string, unknown>> & {
  Screen: ComponentType<Record<string, unknown>>;
};

export default function TabLayout() {
  const { dict } = useAuth();
  const t = dict.navigation;

  return (
    <TabsNav
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#F00F68',
        tabBarInactiveTintColor: '#6E5E7A',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: 'rgba(40, 16, 57, 0.12)',
        },
      }}
    >
      <TabsNav.Screen
        name="index"
        options={{
          title: t.home,
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <TabsNav.Screen
        name="news"
        options={{
          title: t.news,
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="newspaper-outline" size={size} color={color} />
          ),
        }}
      />
      <TabsNav.Screen
        name="explore"
        options={{
          title: t.explore,
          tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
            <Ionicons
              name={focused ? 'search' : 'search-outline'}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <TabsNav.Screen
        name="mic"
        options={{
          href: null,
        }}
      />
      <TabsNav.Screen
        name="videos"
        options={{
          title: t.videos,
          tabBarStyle: { display: 'none' },
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="play-circle-outline" size={size} color={color} />
          ),
        }}
      />
      <TabsNav.Screen
        name="profile"
        options={{
          title: t.profile,
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
      <TabsNav.Screen
        name="article/[slug]"
        options={{
          href: null,
        }}
      />
    </TabsNav>
  );
}
