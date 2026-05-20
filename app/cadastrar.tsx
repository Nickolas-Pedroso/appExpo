import { StyleSheet, TextInput, Button, View } from 'react-native';
import { useState } from 'react';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Cadastrar() {
	const [nome, setNome] = useState('');

	return (
		<ThemedView style={styles.outer}>
			<View style={styles.card}>
				<ThemedText type="title">Cadastrar Item</ThemedText>

				<TextInput
					placeholder="Nome"
					value={nome}
					onChangeText={setNome}
					style={styles.input}
				/>

				<View style={styles.buttonWrapper}>
					<Button title="Salvar" onPress={() => alert(`Salvo: ${nome}`)} />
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
	input: { backgroundColor: '#f5f7fa', padding: 12, marginVertical: 16, borderRadius: 8 },
	buttonWrapper: { marginTop: 8 },
});
