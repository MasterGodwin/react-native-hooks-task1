// FILE: app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="App" />
      <Stack.Screen name="CountdownTimer" />
      <Stack.Screen name="ColorChanger" />
      <Stack.Screen name="EvenNumber" />
      <Stack.Screen name="useCallback" />
      <Stack.Screen name="ContextApi" />
      <Stack.Screen name="HandlingAsyncData" />
      <Stack.Screen name="LocalStorage" />
    </Stack>
  );
}
