import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

type AdaptiveImageProps = {
  uri: string;
  style: StyleProp<ViewStyle>;
  captionFallback: string;
};

export function AdaptiveImage({ uri, style, captionFallback }: AdaptiveImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <View style={[style, styles.fallback]}>
        <Text style={styles.fallbackTitle}>Image unavailable</Text>
        <Text style={styles.fallbackText}>{captionFallback}</Text>
      </View>
    );
  }

  return (
    <Image
      style={style}
      contentFit="cover"
      source={{ uri }}
      transition={220}
      onError={() => setHasError(true)}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    borderWidth: 1,
    borderColor: '#c9dbcb',
    backgroundColor: '#eef6ef',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  fallbackTitle: {
    color: '#224836',
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 6,
  },
  fallbackText: {
    color: '#355848',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
  },
});