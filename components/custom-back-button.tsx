import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type Props = {
  tintColor?: string;
};

export default function CustomBackButton({ tintColor = '#000' }: Props) {
  const router = useRouter();

  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Ionicons name="chevron-back" size={24} color={tintColor} />
        <Text style={[styles.text, { color: tintColor }]}>Voltar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  pressed: {
    opacity: 0.75,
  },
  text: {
    fontSize: 17,
    fontWeight: '600',
    marginLeft: 2,
  },
});
