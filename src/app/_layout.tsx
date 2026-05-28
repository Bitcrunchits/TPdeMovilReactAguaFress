import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      {/* Pantalla de inicio */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      {/* Lista de ítems */}
      <Stack.Screen name="list" options={{ title: 'Listado de Ítems' }} />
      {/* Formulario */}
      <Stack.Screen name="form" options={{ title: 'Crear Ítem' }} />
    </Stack>
  );
}
