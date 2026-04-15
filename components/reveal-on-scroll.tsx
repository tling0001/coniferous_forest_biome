import React, { useState } from 'react';
import {
    Animated,
    LayoutChangeEvent,
    StyleProp,
    useWindowDimensions,
    ViewStyle,
} from 'react-native';

type RevealOnScrollProps = {
  scrollY: Animated.Value;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  delay?: number;
};

export function RevealOnScroll({ scrollY, children, style, delay = 0 }: RevealOnScrollProps) {
  const { height } = useWindowDimensions();
  const [layoutY, setLayoutY] = useState(0);

  const onLayout = (event: LayoutChangeEvent) => {
    setLayoutY(event.nativeEvent.layout.y);
  };

  const start = Math.max(layoutY - height + 120 + delay, 0);
  const end = Math.max(layoutY - height / 2 + delay, 1);

  const opacity = scrollY.interpolate({
    inputRange: [start, end],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const translateY = scrollY.interpolate({
    inputRange: [start, end],
    outputRange: [26, 0],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View onLayout={onLayout} style={[style, { opacity, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
}