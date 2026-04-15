import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

const animals = [
  {
    name: 'Moose',
    adaptation: 'Long legs and wide hooves.',
    survival:
      'Long legs help movement through deep snow and wetlands, while wide hooves improve balance.',
  },
  {
    name: 'Gray Wolf',
    adaptation: 'Thick insulating fur and cooperative pack hunting.',
    survival:
      'Insulation protects against severe cold and pack behavior improves hunting success.',
  },
  {
    name: 'Snowshoe Hare',
    adaptation: 'Seasonal fur color change and oversized hind feet.',
    survival:
      'White winter coats improve camouflage and large feet spread weight on snow like snowshoes.',
  },
  {
    name: 'Canada Lynx',
    adaptation: 'Large, fur-covered paws and sharp hearing.',
    survival:
      'Paws help travel on snow while sensory adaptations support hunting in dense forest.',
  },
  {
    name: 'Caribou (Reindeer)',
    adaptation: 'Migratory behavior and specialized hooves.',
    survival:
      'Migration tracks seasonal food, and hooves dig through snow to reach lichens.',
  },
];

export default function AnimalsScreen() {
  const { width } = useWindowDimensions();
  const columns = width >= 1400 ? 3 : width >= 900 ? 2 : 1;
  const cardWidth = columns === 1 ? '100%' : columns === 2 ? '48.8%' : '32.2%';

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Animals of the Coniferous Forest</Text>

      <View style={styles.grid}>
        <View style={[styles.card, { width: cardWidth }]}>
          <Text style={styles.cardTitle}>Wildlife Gallery</Text>
          <Image
            style={styles.image}
            contentFit="cover"
            source={{
              uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Alaska_moose.jpg/1280px-Alaska_moose.jpg',
            }}
          />
          <Text style={styles.caption}>Moose adapted for cold forests and wetlands.</Text>
          <Image
            style={styles.image}
            contentFit="cover"
            source={{
              uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Eurasian_wolf_2.jpg/1280px-Eurasian_wolf_2.jpg',
            }}
          />
          <Text style={styles.caption}>Gray wolf with thick fur and social hunting behavior.</Text>
        </View>

        {animals.map((animal) => (
          <View key={animal.name} style={[styles.card, { width: cardWidth }]}>
            <Text style={styles.name}>{animal.name}</Text>
            <Text style={styles.text}>Adaptation: {animal.adaptation}</Text>
            <Text style={styles.text}>How it helps survival: {animal.survival}</Text>
          </View>
        ))}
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