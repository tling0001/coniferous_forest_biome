import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useRef } from 'react';
import { Animated, useWindowDimensions } from 'react-native';

type ScreenEnterMotionProps = {
  children: React.ReactNode;
};

export function ScreenEnterMotion({ children }: ScreenEnterMotionProps) {
  const progress = useRef(new Animated.Value(0)).current;
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  useFocusEffect(
    useCallback(() => {
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
      }).start();
    }, [progress, isLandscape])
  );

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: isLandscape ? [28, 0] : [0, 0],
  });

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: isLandscape ? [0, 0] : [24, 0],
  });

  const opacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.55, 1],
  });

  return (
    <Animated.View style={{ flex: 1, opacity, transform: [{ translateX }, { translateY }] }}>
      {children}
    </Animated.View>
  );
}