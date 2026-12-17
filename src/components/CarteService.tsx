import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Service } from '../data/services';

type Props = {
  service: Service;
};

export default function CarteService({ service }: Props) {
  return (
    <Link
      href={{
        pathname: '/services/[id]',
        params: { id: service.id },
      }}
      asChild
    >
      <Pressable style={styles.card}>
        <Text style={styles.title}>{service.nom}</Text>
        <Text>{service.lieu}</Text>
        <Text>{service.horaires}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    margin: 10,
    borderRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003796',
  },
});