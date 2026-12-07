import { ScrollView, StyleSheet, Text } from 'react-native';
import { COLORES } from '@/constants/theme';
import { TarjetaSeccion } from '@/components/TarjetaSeccion';
import { ZONAS_BASE } from '@/data/zonas';

export default function MapaScreen() {
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Text style={styles.titulo}>Mapa de Riesgos y Lugares Seguros</Text>
      <Text style={styles.subtitulo}>
        En el Sprint 3 se integrará el mapa interactivo (react-native-maps) con GPS en tiempo real (expo-location) y cálculo de distancia al punto seguro más cercano.
      </Text>

      {ZONAS_BASE.map((zona) => {
        const esSegura = zona.categoria === 'segura';
        return (
          <TarjetaSeccion
            key={zona.id}
            titulo={zona.nombre}
            descripcion={`${zona.descripcion} (${zona.lat.toFixed(4)}, ${zona.lng.toFixed(4)})`}
            icono={esSegura ? 'shield-checkmark' : 'warning'}
            colorAcento={esSegura ? COLORES.verde : COLORES.rojo}
            colorFondo={esSegura ? COLORES.verdeFondo : COLORES.rojoFondo}
            etiquetaEstado={esSegura ? 'Lugar seguro' : `Zona de riesgo · ${zona.nivel}`}
          />
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    padding: 16,
    gap: 12,
    backgroundColor: COLORES.fondo,
    flexGrow: 1,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORES.textoPrincipal,
  },
  subtitulo: {
    fontSize: 15,
    lineHeight: 21,
    color: COLORES.textoSecundario,
  },
});
