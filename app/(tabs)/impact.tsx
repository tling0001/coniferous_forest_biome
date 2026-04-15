import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

export default function ImpactScreen() {
  const { width } = useWindowDimensions();
  const columns = width >= 1400 ? 3 : width >= 900 ? 2 : 1;
  const cardWidth = columns === 1 ? '100%' : columns === 2 ? '48.8%' : '32.2%';

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Threats, Human Impact, and Visiting</Text>

      <View style={styles.grid}>
        <View style={[styles.card, { width: cardWidth }]}>
          <Text style={styles.cardTitle}>Threats to the Coniferous Forest</Text>
          <Text style={styles.text}>
            1. Deforestation and logging: large clear-cuts fragment habitat and reduce
            biodiversity.
          </Text>
          <Text style={styles.text}>
            2. Climate change: warming temperatures increase pest outbreaks and wildfire intensity.
          </Text>
          <Text style={styles.text}>
            3. Mining, roads, and energy development: infrastructure breaks migration routes and
            introduces pollution.
          </Text>
          <Text style={styles.text}>
            4. Peatland drainage: releases stored carbon and damages wetland ecosystems.
          </Text>
        </View>

        <View style={[styles.card, { width: cardWidth }]}>
          <Text style={styles.cardTitle}>Causes and Effects</Text>
          <Text style={styles.text}>
            Causes include demand for timber, fossil fuel extraction, road expansion, and
            greenhouse gas emissions.
          </Text>
          <Text style={styles.text}>
            Effects include habitat loss, lower animal populations, shifts in species ranges, and
            faster release of carbon that can accelerate global warming.
          </Text>
          <Text style={styles.caption}>Wildfire in a forested landscape.</Text>
          <Image
            style={styles.image}
            contentFit="cover"
            source={{
              uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Forest_fire_near_Spain.jpg/1280px-Forest_fire_near_Spain.jpg',
            }}
          />
        </View>

        <View style={[styles.card, { width: cardWidth }]}>
          <Text style={styles.cardTitle}>Why Visit This Biome?</Text>
          <Text style={styles.text}>
            1. Scenic landscapes with evergreen forests, mountain lakes, and wildlife viewing.
          </Text>
          <Text style={styles.text}>
            2. Seasonal experiences such as summer hiking, autumn colors, and winter snow
            activities.
          </Text>
          <Text style={styles.text}>
            3. Educational value for understanding ecology, climate systems, and conservation.
          </Text>
          <Text style={styles.text}>
            4. Cultural significance for Indigenous communities and local economies tied to the
            land.
          </Text>
        </View>
      </View>
    </ScrollView>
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
  cardTitle: {
    fontSize: 20,
    color: '#1f5e43',
    fontWeight: '700',
  },
  text: {
    fontSize: 15,
    color: '#2d4236',
    lineHeight: 21,
  },
  caption: {
    marginTop: 2,
    fontSize: 13,
    color: '#41624f',
  },
  image: {
    width: '100%',
    height: 195,
    borderRadius: 10,
  },
});