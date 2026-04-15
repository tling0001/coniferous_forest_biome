import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#1f5e43',
        tabBarInactiveTintColor: '#4c6a58',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#e8f2ea',
          borderTopColor: '#c4d7c6',
          height: 66,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontFamily: 'Trebuchet MS',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons size={22} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="biome"
        options={{
          title: 'Biome',
          tabBarIcon: ({ color }) => <Ionicons size={22} name="earth" color={color} />,
        }}
      />
      <Tabs.Screen
        name="plants"
        options={{
          title: 'Plants',
          tabBarIcon: ({ color }) => <Ionicons size={22} name="leaf" color={color} />,
        }}
      />
      <Tabs.Screen
        name="animals"
        options={{
          title: 'Animals',
          tabBarIcon: ({ color }) => <Ionicons size={22} name="paw" color={color} />,
        }}
      />
      <Tabs.Screen
        name="impact"
        options={{
          title: 'Impact',
          tabBarIcon: ({ color }) => <Ionicons size={22} name="warning" color={color} />,
        }}
      />
      <Tabs.Screen
        name="references"
        options={{
          title: 'Sources',
          tabBarIcon: ({ color }) => <Ionicons size={22} name="library" color={color} />,
        }}
      />
    </Tabs>
  );
}
