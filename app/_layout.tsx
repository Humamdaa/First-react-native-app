import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  return (
    <Stack
      initialRouteName="(tabs)/index"
      screenOptions={{ headerShown: false }}
    />
  );
}
