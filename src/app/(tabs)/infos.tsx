import { StyleSheet, Text, View } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>À propos</Text>
      <Text>CampusServices -- FSA Ouarzazate</Text>
      <Text>Projet pédagogique IAIL S5</Text>
      <Text>Toutes les données sont locales.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003796',
  },
});