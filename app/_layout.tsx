import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Platform } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import CustomBackButton from '@/components/custom-back-button';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerTitle: '',
          headerTransparent: false,
          headerStyle: {
            backgroundColor: '#ffffff',
            height: Platform.OS === 'ios' ? 170 : 120,
            paddingTop: Platform.OS === 'ios' ? 50 : 20,
          },
          headerLeftContainerStyle: {
            paddingTop: Platform.OS === 'ios' ? 50 : 20,
            paddingLeft: 12,
          },
          headerTintColor: '#000',
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="cadastrar"
          options={{
            title: '',
            headerLeft: () => <CustomBackButton />,
          }}
        />
        <Stack.Screen
          name="gerenciar"
          options={{
            title: '',
            headerLeft: () => <CustomBackButton />,
          }}
        />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar
        style={colorScheme === 'dark' ? 'light' : 'dark'}
          backgroundColor="#ffffff" />
    </ThemeProvider>
  );
}
