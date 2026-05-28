import { useRouter } from 'expo-router';
import { Text, View, Pressable } from 'react-native';
import { styles } from './styles/index.styles';

export default function IndexScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AguaFressTP</Text>
      <Text style={styles.welcome}>Expone tus productos y ofrecelos a tu cartera de clientes</Text>
      <Pressable style={styles.button} onPress={() => router.push('/list')}>
        <Text style={styles.buttonText}>Ver Listado</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => router.push('/form')}>
        <Text style={styles.buttonText}>Crear Ítem</Text>
      </Pressable>
    </View>
  );
}
