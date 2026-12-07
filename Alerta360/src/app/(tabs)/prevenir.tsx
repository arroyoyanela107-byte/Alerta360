import { ScrollView, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORES } from '@/constants/theme';
import { DESASTRES } from '@/data/desastres';
import { TarjetaSeccion } from '@/components/TarjetaSeccion';

export default function PrevenirScreen() {
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Text style={styles.titulo}>Guías de Prevención (Sin Internet)</Text>
      <Text style={styles.subtitulo}>
        Catálogo base cargado en src/data/desastres.ts para consulta rápida ante emergencias. En el Sprint 2 se habilitará la vista detallada Antes, Durante y Después.
      </Text>

      {DESASTRES.map((item) => (
        <TarjetaSeccion
          key={item.id}
          titulo={item.nombre}
          descripcion={item.resumen}
          icono={item.icono as keyof typeof Ionicons.glyphMap}
          colorAcento={item.color}
          etiquetaEstado={`${item.antes.length + item.durante.length + item.despues.length} recomendaciones`}
        />
      ))}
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
