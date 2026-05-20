import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Home() {
	return (
		<ThemedView style={styles.container}>
			<ThemedText type="title">Atividade Sistema CRUD</ThemedText>

			<Link href="/cadastrar" style={styles.link}>
				<ThemedText type="link">Cadastrar</ThemedText>
			</Link>

			<Link href="/gerenciar" style={styles.link}>
				<ThemedText type="link">Gerenciar</ThemedText>
			</Link>
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
	link: { marginTop: 16 },
});
