import { View, Text, Button, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Gerenciar() {
  return (
    <ThemedView style={styles.outer}>
      <View style={styles.card}>
        <ThemedText type="title">Gerenciamento de Dados</ThemedText>

        <View style={styles.buttonWrapper}>
          <Button title="Listar Dados" onPress={() => alert('Listando dados')} />
        </View>

        <View style={styles.buttonWrapper}>
          <Button title="Alterar Dados" onPress={() => alert('Alterando dados')} />
        </View>

        <View style={styles.buttonWrapper}>
          <Button title="Deletar Dados" onPress={() => alert('Deletando dados')} />
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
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
  },
  buttonWrapper: {
    marginTop: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
});