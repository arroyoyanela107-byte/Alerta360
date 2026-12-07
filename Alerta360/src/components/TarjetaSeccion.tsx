import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORES } from '@/constants/theme';

type Props = {
  titulo: string;
  descripcion: string;
  icono: keyof typeof Ionicons.glyphMap;
  colorAcento: string;
  colorFondo?: string;
  etiquetaEstado?: string;
};

/**
 * Tarjeta accesible reutilizable para mostrar secciones y módulos en las pantallas base.
 */
export function TarjetaSeccion({
  titulo,
  descripcion,
  icono,
  colorAcento,
  colorFondo = COLORES.superficie,
  etiquetaEstado,
}: Props) {
  return (
    <View style={[styles.tarjeta, { backgroundColor: colorFondo, borderLeftColor: colorAcento }]}>
      <View style={styles.filaSuperior}>
        <View style={[styles.iconoCaja, { backgroundColor: colorAcento }]}>
          <Ionicons name={icono} size={22} color={COLORES.blanco} />
        </View>
        <View style={styles.textoContenedor}>
          <Text style={styles.titulo}>{titulo}</Text>
          {etiquetaEstado ? (
            <Text style={[styles.etiqueta, { color: colorAcento }]}>{etiquetaEstado}</Text>
          ) : null}
        </View>
      </View>
      <Text style={styles.descripcion}>{descripcion}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderLeftWidth: 6,
    gap: 10,
  },
  filaSuperior: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconoCaja: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoContenedor: {
    flex: 1,
    gap: 2,
  },
  titulo: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORES.textoPrincipal,
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  descripcion: {
    fontSize: 15,
    lineHeight: 21,
    color: COLORES.textoSecundario,
  },
});
