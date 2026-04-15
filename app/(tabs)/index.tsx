import { useRef } from 'react';
import { Animated, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { RevealOnScroll } from '@/components/reveal-on-scroll';
import { ScreenEnterMotion } from '@/components/screen-enter-motion';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const columns = width >= 1400 ? 3 : width >= 900 ? 2 : 1;
  const cardWidth = columns === 1 ? '100%' : columns === 2 ? '48.8%' : '32.2%';
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <ScreenEnterMotion>
      <Animated.ScrollView
        style={styles.page}
        contentContainerStyle={styles.content}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
        scrollEventThrottle={16}>
        <View style={styles.grid}>
          <RevealOnScroll
            scrollY={scrollY}
            style={[styles.hero, { width: cardWidth }, columns === 1 ? null : styles.heroWide]}>
            <Text style={styles.title}>Coniferous Forest Biome</Text>
            <Text style={styles.subtitle}>Taiga Ecosystems Across the Northern Hemisphere</Text>
            <Text style={styles.intro}>
              The coniferous forest, also called the taiga or boreal forest, is one of the largest
              terrestrial biomes on Earth. This website explores its climate and distribution, key
              plant and animal adaptations, major human impacts, and why this biome is worth
              visiting and protecting.
            </Text>
          </RevealOnScroll>

          <RevealOnScroll scrollY={scrollY} style={[styles.card, { width: cardWidth }]} delay={100}>
            <Text style={styles.cardTitle}>Overview</Text>
            <Text style={styles.bullet}>
              Discover where coniferous forests are found, what conditions shape them, and how
              species survive in long winters with short growing seasons.
            </Text>
            <Text style={styles.bullet}>
              Explore dedicated pages for biome characteristics, plant and animal adaptations, human
              impact, conservation concerns, and source material.
            </Text>
          </RevealOnScroll>
        </View>
      </Animated.ScrollView>
    </ScreenEnterMotion>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f4f9f4',
  },
  content: {
    padding: 18,
    gap: 14,
    paddingBottom: 100,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  hero: {
    backgroundColor: '#1f5e43',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  heroWide: {
    minHeight: 290,
  },
  title: {
    color: '#f2fff5',
    fontSize: 32,
    fontWeight: '800',
    fontFamily: 'Georgia',
  },
  subtitle: {
    color: '#d7f3df',
    marginTop: 6,
    fontSize: 17,
    fontWeight: '700',
  },
  intro: {
    marginTop: 14,
    color: '#f0fff3',
    lineHeight: 23,
    fontSize: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#d4e8d8',
    padding: 16,
    gap: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#214c38',
    marginBottom: 4,
  },
  bullet: {
    color: '#2c4437',
    fontSize: 15,
    lineHeight: 21,
  },
});
