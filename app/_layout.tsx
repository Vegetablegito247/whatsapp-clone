import { StatusBar } from 'react-native';
import '../global.css';
import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <StatusBar barStyle={'dark-content'} />
    <Stack.Screen name='(tab)' options={{ headerShown: false }} />
  </Stack>;
}
