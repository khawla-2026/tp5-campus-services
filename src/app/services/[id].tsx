import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';
import { services } from '../../data/services';

export default function DetailService() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const service = services.find((item) => item.id === id);

  if (!service) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Service introuvable</Text>
        <Text>Identifiant non reconnu : {id}</Text>
        <Button title="Retour aux services" onPress={() => router.replace('/services')} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{service.nom}</Text>
      <Text>Lieu : {service.lieu}</Text>
      <Text>Horaires : {service.horaires}</Text>
      <Text>Description : {service.description}</Text>
      <Button title="Retour" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    gap: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003796',
  },
});