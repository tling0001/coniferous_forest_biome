import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.title}>Coniferous Forest Biome</Text>
        <Text style={styles.subtitle}>A Multi-Screen Biome Project</Text>
        <Text style={styles.intro}>
          The coniferous forest, also called the taiga or boreal forest, is one of the largest
          terrestrial biomes on Earth. This project explores its climate and distribution, key plant
          and animal adaptations, major human impacts, and why this biome is worth visiting and
          protecting.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>How To Use This Website</Text>
        <Text style={styles.bullet}>- Open tabs along the bottom to switch between screens.</Text>
        <Text style={styles.bullet}>- Biome: characteristics, locations, and terrestrial vs aquatic comparison.</Text>
        <Text style={styles.bullet}>- Plants: 5 coniferous forest plants and their adaptations.</Text>
        <Text style={styles.bullet}>- Animals: 5 coniferous forest animals and their adaptations.</Text>
        <Text style={styles.bullet}>- Impact: threats, causes/effects, and reasons to visit.</Text>
        <Text style={styles.bullet}>- Sources: references and image credits.</Text>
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
    padding: 18,
    gap: 14,
    paddingBottom: 100,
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
