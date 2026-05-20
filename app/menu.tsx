import { StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Menu() {
	return (
		<ThemedView style={styles.container}>
			<ThemedText type="title">Menu</ThemedText>
			<Link href="/" style={styles.link}>
				<ThemedText type="link">Home</ThemedText>
			</Link>
			<Link href="/cadastrar" style={styles.link}>
				<ThemedText type="link">Cadastrar</ThemedText>
			</Link>
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
	link: { marginTop: 12 },
});
