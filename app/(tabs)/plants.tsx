import { useRef } from 'react';
import { Animated, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { AdaptiveImage } from '@/components/adaptive-image';
import { RevealOnScroll } from '@/components/reveal-on-scroll';
import { ScreenEnterMotion } from '@/components/screen-enter-motion';

const plants = [
  {
    name: 'Black Spruce',
    adaptation: 'Narrow, cone-shaped crown and flexible branches.',
    survival:
      'This shape helps shed heavy snow so branches do not break during long winters.',
  },
  {
    name: 'Lodgepole Pine',
    adaptation: 'Some cones open best after heat from fire (serotiny).',
    survival:
      'After wildfires, seeds are released into nutrient-rich ash soil, helping quick regrowth.',
  },
  {
    name: 'Balsam Fir',
    adaptation: 'Waxy needle coating and evergreen needles.',
    survival:
      'Waxy needles reduce water loss and allow photosynthesis as soon as temperatures rise.',
  },
  {
    name: 'Paper Birch',
    adaptation: 'Light-colored bark and fast growth in openings.',
    survival:
      'Reflective bark helps prevent overheating while rapid growth captures sunlight after disturbance.',
  },
  {
    name: 'Reindeer Lichen',
    adaptation: 'Can photosynthesize at low temperatures and with limited moisture.',
    survival:
      'It survives thin soils and supports food webs by feeding herbivores such as caribou.',
  },
];

export default function PlantsScreen() {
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
          <Text style={styles.header}>Plants of the Coniferous Forest</Text>
        </RevealOnScroll>

        <View style={styles.grid}>
          <RevealOnScroll scrollY={scrollY} style={[styles.card, { width: cardWidth }]} delay={60}>
            <Text style={styles.cardTitle}>Plant Gallery</Text>
            <AdaptiveImage
              style={styles.image}
              uri="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Picea_mariana_Boreal_forest.jpg/1280px-Picea_mariana_Boreal_forest.jpg"
              captionFallback="Black spruce in boreal forest conditions."
            />
            <Text style={styles.caption}>Black spruce in boreal forest conditions.</Text>
            <AdaptiveImage
              style={styles.image}
              uri="https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Pinus_contorta_cones.jpg/1280px-Pinus_contorta_cones.jpg"
              captionFallback="Lodgepole pine cones adapted to disturbance."
            />
            <Text style={styles.caption}>Lodgepole pine cones adapted to disturbance.</Text>
          </RevealOnScroll>

          {plants.map((plant, index) => (
            <RevealOnScroll
              key={plant.name}
              scrollY={scrollY}
              style={[styles.card, { width: cardWidth }]}
              delay={110 + index * 35}>
              <Text style={styles.name}>{plant.name}</Text>
              <Text style={styles.text}>Adaptation: {plant.adaptation}</Text>
              <Text style={styles.text}>How it helps survival: {plant.survival}</Text>
            </RevealOnScroll>
          ))}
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
    fontSize: 30,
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
    gap: 7,
  },
  cardTitle: {
    fontSize: 20,
    color: '#1f5e43',
    fontWeight: '700',
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginTop: 2,
  },
  caption: {
    fontSize: 13,
    color: '#41624f',
  },
  name: {
    fontSize: 18,
    color: '#1f5e43',
    fontWeight: '700',
  },
  text: {
    fontSize: 15,
    color: '#2d4236',
    lineHeight: 21,
  },
});