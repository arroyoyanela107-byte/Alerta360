import { ScrollView, StyleSheet, Text } from 'react-native';
import { COLORES } from '@/constants/theme';
import { TarjetaSeccion } from '@/components/TarjetaSeccion';

export default function FamiliaScreen() {
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Text style={styles.titulo}>Contactos y Plan Familiar</Text>
      <Text style={styles.subtitulo}>
        Módulo planificado para el Sprint 2 para registrar contactos de confianza y el plan de encuentro familiar con persistencia offline en AsyncStorage.
      </Text>

      <TarjetaSeccion
        titulo="Contactos de emergencia"
        descripcion="Registra familiares, vecinos o servicios locales para marcar rápidamente desde el botón SOS."
        icono="call"
        colorAcento={COLORES.rojo}
        colorFondo={COLORES.rojoFondo}
        etiquetaEstado="Acceso rápido"
      />

      <TarjetaSeccion
        titulo="Punto de encuentro y mochila"
        descripcion="Define el lugar seguro acordado por la familia y los insumos básicos de emergencia."
        icono="home"
        colorAcento={COLORES.verde}
        colorFondo={COLORES.verdeFondo}
        etiquetaEstado="Disponible sin internet"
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
