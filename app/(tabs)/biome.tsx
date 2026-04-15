import { useRef } from 'react';
import { Animated, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { AdaptiveImage } from '@/components/adaptive-image';
import { RevealOnScroll } from '@/components/reveal-on-scroll';
import { ScreenEnterMotion } from '@/components/screen-enter-motion';

export default function BiomeScreen() {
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
          <Text style={styles.header}>Biome Characteristics and Location</Text>
        </RevealOnScroll>

        <View style={styles.grid}>
          <RevealOnScroll scrollY={scrollY} style={[styles.card, { width: cardWidth }]} delay={60}>
            <Text style={styles.cardTitle}>Coniferous Forest Overview</Text>
            <Text style={styles.text}>
              The coniferous forest is mostly a terrestrial biome dominated by evergreen trees such
              as spruce, fir, and pine. It has long, cold winters and short, mild summers.
            </Text>
            <Text style={styles.text}>Average temperature: about -10 C to 15 C across the year.</Text>
            <Text style={styles.text}>
              Average precipitation: about 30 to 85 cm per year, mostly snow.
            </Text>
            <Text style={styles.text}>
              Seasons: yes, with dramatic differences between winter and summer.
            </Text>
          </RevealOnScroll>

          <RevealOnScroll scrollY={scrollY} style={[styles.card, { width: cardWidth }]} delay={110}>
            <Text style={styles.cardTitle}>Distribution and World Locations</Text>
            <Text style={styles.text}>
              Coniferous forests are found mainly in North America, Europe, and Asia, especially in
              Canada, Alaska (United States), Scandinavia (Norway, Sweden, Finland), and Russia.
            </Text>
            <Text style={styles.caption}>Map of global taiga/coniferous forest distribution</Text>
            <AdaptiveImage
              style={styles.map}
              uri="https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Map_Taiga.png/1280px-Map_Taiga.png"
              captionFallback="Map of global taiga and coniferous forest distribution."
            />
          </RevealOnScroll>

          <RevealOnScroll scrollY={scrollY} style={[styles.card, { width: cardWidth }]} delay={160}>
            <Text style={styles.cardTitle}>Terrestrial and Aquatic Comparison</Text>

          <View style={styles.compareBlock}>
            <Text style={styles.compareTitle}>Terrestrial Biome (Coniferous Forest)</Text>
            <Text style={styles.text}>Distribution/location: subarctic and cool temperate regions.</Text>
            <Text style={styles.text}>Precipitation: low to moderate, mostly snow.</Text>
            <Text style={styles.text}>Temperature: cold annual averages with short warm season.</Text>
            <Text style={styles.text}>Climate: cold, dry winters and short growing season.</Text>
            <Text style={styles.text}>Are there seasons?: yes, very strong winter-summer contrast.</Text>
          </View>

          <View style={styles.compareBlock}>
            <Text style={styles.compareTitle}>Aquatic Biome in the Region (Lakes/Rivers/Wetlands)</Text>
            <Text style={styles.text}>
              Distribution/location: freshwater systems within taiga landscapes.
            </Text>
            <Text style={styles.text}>
              Physical and chemical environment: cold water, high oxygen, seasonal ice cover.
            </Text>
            <Text style={styles.text}>
              Geological features: glacial lakes, peatlands, and braided rivers.
            </Text>
            <Text style={styles.text}>
              Zonation: shallow shore zone, open-water zone, and bottom/deep-water zone.
            </Text>
            <Text style={styles.text}>Do seasons affect the water?: yes, strongly.</Text>
            <Text style={styles.text}>
              Effects: winter freezing lowers sunlight and photosynthesis, while spring melt
              increases flow, nutrients, and sediment transport.
            </Text>
          </View>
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
    gap: 8,
  },
  cardTitle: {
    fontSize: 20,
    color: '#1f5e43',
    fontWeight: '700',
    marginBottom: 4,
  },
  text: {
    fontSize: 15,
    color: '#2d4236',
    lineHeight: 21,
  },
  caption: {
    marginTop: 4,
    fontSize: 13,
    color: '#41624f',
  },
  map: {
    width: '100%',
    height: 190,
    borderRadius: 10,
    marginTop: 6,
  },
  compareBlock: {
    marginTop: 8,
    backgroundColor: '#edf7ef',
    borderRadius: 10,
    padding: 10,
    gap: 4,
  },
  compareTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#18422f',
    marginBottom: 2,
  },
});