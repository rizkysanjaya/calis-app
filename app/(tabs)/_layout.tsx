/**
 * Tujuan: Struktur navigasi utama (Tab Navigation) untuk aplikasi.
 * Dipakai oleh: RootLayout (app/_layout.tsx)
 * Dependensi: expo-router, @expo/vector-icons
 * Fungsi utama: TabLayout
 * Side effect: Merender UI tab bar.
 */
import React from 'react';
import { Tabs } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#06B6D4',
        tabBarInactiveTintColor: '#acb3b7',
        tabBarStyle: {
          backgroundColor: '#f7f9fb',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerStyle: {
          backgroundColor: '#f7f9fb',
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitleStyle: {
          fontFamily: 'PlusJakartaSans_700Bold',
          color: '#2c3437',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Library',
          tabBarIcon: ({ color }) => <FontAwesome5 name="dumbbell" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="today"
        options={{
          title: 'Today',
          tabBarIcon: ({ color }) => <FontAwesome5 name="calendar-day" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="journey"
        options={{
          title: 'Journey',
          tabBarIcon: ({ color }) => <FontAwesome5 name="route" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
