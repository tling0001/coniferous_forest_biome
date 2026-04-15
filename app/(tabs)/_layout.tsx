import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { useWindowDimensions } from 'react-native';

export default function TabLayout() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#1f5e43',
        tabBarInactiveTintColor: '#4c6a58',
        headerShown: false,
        tabBarPosition: isLandscape ? 'left' : 'bottom',
        tabBarVariant: isLandscape ? 'material' : 'uikit',
        animation: isLandscape ? 'shift' : 'fade',
        unmountOnBlur: true,
        tabBarStyle: {
          backgroundColor: '#e8f2ea',
          borderTopColor: '#c4d7c6',
          borderRightColor: '#c4d7c6',
          borderRightWidth: isLandscape ? 1 : 0,
          borderTopWidth: isLandscape ? 0 : 1,
          width: isLandscape ? 108 : undefined,
          height: isLandscape ? '100%' : 66,
          paddingBottom: isLandscape ? 12 : 8,
          paddingTop: isLandscape ? 20 : 8,
        },
        tabBarLabelStyle: {
          fontSize: isLandscape ? 12 : 11,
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
