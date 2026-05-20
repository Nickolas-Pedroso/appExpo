import { StyleSheet, View, Pressable, Text } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Login() {
  const router = useRouter();

  return (
    <ThemedView style={styles.outer}>
      <View style={styles.card}>
        <ThemedText type="title">Bem-vindo</ThemedText>

        <Pressable style={styles.button} onPress={() => router.push('/cadastrar')}>
          <Text style={styles.buttonText}>Cadastrar</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.buttonSecondary]} onPress={() => router.push('/gerenciar')}>
          <Text style={[styles.buttonText, styles.buttonTextSecondary]}>Gerenciar</Text>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    alignItems: 'stretch',
  },
  button: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#0a7ea4',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  buttonSecondary: {
    backgroundColor: '#ffffff',
  },
  buttonText: {
    color: '#0a7ea4',
    fontWeight: '700',
    fontSize: 16,
  },
  buttonTextSecondary: {
    color: '#0a7ea4',
  },
});
