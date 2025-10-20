import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007BFF',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { backgroundColor: '#fff' },
      }}
    >
      {/* Aba Loja Artur */}
      <Tabs.Screen
        name="lojaArtur"
        options={{
          title: 'Loja Artur',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="store" size={size} color={color} />
          ),
        }}
      />

      {/* Aba Loja Limeira */}
      <Tabs.Screen
        name="lojaLimeira"
        options={{
          title: 'Loja Limeira',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="storefront" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
