import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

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
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Plants of the Coniferous Forest</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Required Plant Images</Text>
        <Image
          style={styles.image}
          contentFit="cover"
          source={{
            uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Picea_mariana_Boreal_forest.jpg/1280px-Picea_mariana_Boreal_forest.jpg',
          }}
        />
        <Text style={styles.caption}>Black spruce in boreal forest conditions.</Text>
        <Image
          style={styles.image}
          contentFit="cover"
          source={{
            uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Pinus_contorta_cones.jpg/1280px-Pinus_contorta_cones.jpg',
          }}
        />
        <Text style={styles.caption}>Lodgepole pine cones adapted to disturbance.</Text>
      </View>

      {plants.map((plant) => (
        <View key={plant.name} style={styles.card}>
          <Text style={styles.name}>{plant.name}</Text>
          <Text style={styles.text}>Adaptation: {plant.adaptation}</Text>
          <Text style={styles.text}>How it helps survival: {plant.survival}</Text>
        </View>
      ))}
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