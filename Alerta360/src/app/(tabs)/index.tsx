import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { COLORES } from '@/constants/theme';
import { TarjetaSeccion } from '@/components/TarjetaSeccion';

export default function AlertasScreen() {
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.encabezado}>
        <Text style={styles.titulo}>Alerta 360</Text>
        <Text style={styles.subtitulo}>
          Prevención, orientación y respuesta rápida ante desastres naturales.
        </Text>
      </View>

      <View style={styles.accionesRapidas}>
        <Pressable
          style={[styles.botonGrande, { backgroundColor: COLORES.rojo }]}
          onPress={() => router.push('/familia')}
        >
          <Ionicons name="call" size={28} color={COLORES.blanco} />
          <Text style={styles.botonTexto}>BOTÓN SOS</Text>
          <Text style={styles.botonSubtexto}>Acceso rápido (Sprint 2)</Text>
        </Pressable>

        <Pressable
          style={[styles.botonGrande, { backgroundColor: COLORES.verde }]}
          onPress={() => router.push('/prevenir')}
        >
          <Ionicons name="checkmark-circle" size={28} color={COLORES.blanco} />
          <Text style={styles.botonTexto}>ESTOY A SALVO</Text>
          <Text style={styles.botonSubtexto}>Confirmación (Sprint 2)</Text>
        </Pressable>
      </View>

      <Text style={styles.seccionTitulo}>Niveles de riesgo y color</Text>

      <TarjetaSeccion
        titulo="Información preventiva"
        descripcion="Guías de preparación antes, durante y después disponibles sin internet."
        icono="information-circle"
        colorAcento={COLORES.azul}
        colorFondo={COLORES.azulFondo}
        etiquetaEstado="Nivel informativo"
      />

      <TarjetaSeccion
        titulo="Precaución y vigilancia"
        descripcion="Zonas con alerta moderada y monitoreo preventivo según tu ubicación."
        icono="warning"
        colorAcento={COLORES.naranja}
        colorFondo={COLORES.naranjaFondo}
        etiquetaEstado="Riesgo medio"
      />

      <TarjetaSeccion
        titulo="Emergencia activa"
        descripcion="Zonas de alto riesgo, botón SOS y reporte inmediato de incidentes."
        icono="flame"
        colorAcento={COLORES.rojo}
        colorFondo={COLORES.rojoFondo}
        etiquetaEstado="Riesgo alto"
      />

      <TarjetaSeccion
        titulo="Lugares seguros y resguardo"
        descripcion="Puntos de encuentro y verificación de bienestar familiar."
        icono="leaf"
        colorAcento={COLORES.verde}
        colorFondo={COLORES.verdeFondo}
        etiquetaEstado="Zona segura"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    padding: 16,
    gap: 14,
    backgroundColor: COLORES.fondo,
  },
  encabezado: {
    gap: 4,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORES.textoPrincipal,
  },
  subtitulo: {
    fontSize: 15,
    color: COLORES.textoSecundario,
    lineHeight: 21,
  },
  accionesRapidas: {
    flexDirection: 'row',
    gap: 12,
  },
  botonGrande: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  botonTexto: {
    color: COLORES.blanco,
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
  },
  botonSubtexto: {
    color: COLORES.blanco,
    fontSize: 12,
    opacity: 0.9,
    textAlign: 'center',
  },
  seccionTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORES.textoPrincipal,
    marginTop: 4,
  },
});
