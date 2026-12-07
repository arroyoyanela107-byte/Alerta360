import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORES } from '@/constants/theme';

function TabIcon({
  name,
  color,
  size,
}: {
  name: keyof typeof Ionicons.glyphMap;
  color: unknown;
  size: number;
}) {
  return (
    <Ionicons
      name={name}
      size={size}
      color={typeof color === 'string' ? color : COLORES.textoSecundario}
    />
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORES.rojo,
        tabBarInactiveTintColor: COLORES.textoSecundario,
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: COLORES.superficie,
          borderTopColor: COLORES.borde,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: { backgroundColor: COLORES.azul },
        headerTintColor: COLORES.blanco,
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Alertas',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="alert-circle" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="mapa"
        options={{
          title: 'Mapa',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="map" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="prevenir"
        options={{
          title: 'Prevenir',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="shield-checkmark" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="reportar"
        options={{
          title: 'Reportar',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="camera" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="familia"
        options={{
          title: 'Familia',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name="people" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
