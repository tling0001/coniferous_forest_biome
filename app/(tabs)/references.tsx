import { useRef } from 'react';
import { Animated, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { RevealOnScroll } from '@/components/reveal-on-scroll';
import { ScreenEnterMotion } from '@/components/screen-enter-motion';

export default function ReferencesScreen() {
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
        <RevealOnScroll scrollY={scrollY}>
          <Text style={styles.header}>References and Image Credits</Text>
        </RevealOnScroll>

        <View style={styles.grid}>
          <RevealOnScroll scrollY={scrollY} style={[styles.card, { width: cardWidth }]} delay={60}>
            <Text style={styles.sectionTitle}>Project References</Text>
            <Text style={styles.item}>1. National Geographic Society. Taiga Biome Overview.</Text>
            <Text style={styles.item}>2. World Wildlife Fund (WWF). Boreal Forest (Taiga) facts.</Text>
            <Text style={styles.item}>3. Encyclopaedia Britannica. Taiga biome description.</Text>
            <Text style={styles.item}>
              4. NASA Earth Observatory resources on boreal forests and climate change.
            </Text>
          </RevealOnScroll>

          <RevealOnScroll scrollY={scrollY} style={[styles.card, { width: cardWidth }]} delay={110}>
            <Text style={styles.sectionTitle}>Image Credits Used In This Project</Text>
            <Text style={styles.item}>- Map image: Wikimedia Commons, Map_Taiga.png.</Text>
            <Text style={styles.item}>
              - Plant image 1: Wikimedia Commons, Picea_mariana_Boreal_forest.jpg.
            </Text>
            <Text style={styles.item}>
              - Plant image 2: Wikimedia Commons, Pinus_contorta_cones.jpg.
            </Text>
            <Text style={styles.item}>- Animal image 1: Wikimedia Commons, Alaska_moose.jpg.</Text>
            <Text style={styles.item}>- Animal image 2: Wikimedia Commons, Eurasian_wolf_2.jpg.</Text>
            <Text style={styles.item}>- Threat image: Wikimedia Commons, Forest_fire_near_Spain.jpg.</Text>
          </RevealOnScroll>

          <RevealOnScroll scrollY={scrollY} style={[styles.card, { width: cardWidth }]} delay={160}>
            <Text style={styles.sectionTitle}>Note</Text>
            <Text style={styles.note}>
              If your teacher requires full citation format (MLA or APA), you can convert these
              source entries into that style and add dates accessed.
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
    padding: 16,
    gap: 14,
    paddingBottom: 100,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  header: {
    fontSize: 29,
    color: '#1e4f39',
    fontWeight: '800',
    fontFamily: 'Georgia',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#d4e8d8',
    padding: 14,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#1f5e43',
    fontWeight: '700',
  },
  item: {
    fontSize: 15,
    color: '#2d4236',
    lineHeight: 21,
  },
  note: {
    fontSize: 15,
    color: '#2d4236',
    lineHeight: 21,
  },
});