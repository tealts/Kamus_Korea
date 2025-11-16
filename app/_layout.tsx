import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="flashcard/[id]" options={{ 
          headerShown: true, 
          title: 'Flashcard',
          headerStyle: { backgroundColor: '#3B82F6' },
          headerTintColor: '#fff',
        }} />
        {/* ✅ TAMBAH SCREEN EDIT */}
        <Stack.Screen name="edit-vocabulary" options={{ 
          headerShown: true,
          title: 'Edit Kosakata',
          headerStyle: { backgroundColor: '#3B82F6' },
          headerTintColor: '#fff',
        }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}