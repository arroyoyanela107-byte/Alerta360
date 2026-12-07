import { ScrollView, StyleSheet, Text } from 'react-native';
import { COLORES } from '@/constants/theme';
import { TarjetaSeccion } from '@/components/TarjetaSeccion';

export default function ReportarScreen() {
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Text style={styles.titulo}>Reportes Ciudadanos</Text>
      <Text style={styles.subtitulo}>
        Módulo planificado para el Sprint 3 con captura fotográfica (expo-camera), ubicación GPS y almacenamiento local en AsyncStorage.
      </Text>

      <TarjetaSeccion
        titulo="1. Capturar evidencia"
        descripcion="Fotografía el incidente con la cámara del dispositivo usando expo-camera."
        icono="camera"
        colorAcento={COLORES.azul}
        etiquetaEstado="Paso 1"
      />

      <TarjetaSeccion
        titulo="2. Clasificar emergencia"
        descripcion="Selecciona el tipo de desastre (inundación, terremoto, incendio o deslizamiento) y añade una nota breve."
        icono="list"
        colorAcento={COLORES.naranja}
        etiquetaEstado="Paso 2"
      />

      <TarjetaSeccion
        titulo="3. Guardar en historial local"
        descripcion="Persiste la foto, fecha y coordenadas en AsyncStorage para consulta incluso sin conexión."
        icono="save"
        colorAcento={COLORES.verde}
        etiquetaEstado="Paso 3"
      />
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
