import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TipoDesastreId } from '@/data/desastres';

export type ContactoEmergencia = {
  id: string;
  nombre: string;
  telefono: string;
  parentesco: string;
};

export type PlanFamiliar = {
  puntoEncuentro: string;
  responsable: string;
  notasMochila: string;
};

export type EstadoSalvo = {
  confirmadoEn: string;
  nota?: string;
};

export type ReporteIncidente = {
  id: string;
  tipoDesastre: TipoDesastreId;
  descripcion: string;
  fotoUri: string;
  fecha: string;
  lat?: number;
  lng?: number;
};

export const CLAVES_STORAGE = {
  contactos: 'alerta360:contactos',
  planFamiliar: 'alerta360:plan-familiar',
  estadoSalvo: 'alerta360:estado-salvo',
  reportes: 'alerta360:reportes',
} as const;

/**
 * Lee un valor JSON desde AsyncStorage devolviendo un valor por defecto si no existe.
 */
export async function leerJson<T>(clave: string, valorInicial: T): Promise<T> {
  const contenido = await AsyncStorage.getItem(clave);
  if (!contenido) return valorInicial;
  return JSON.parse(contenido) as T;
}

/**
 * Serializa y guarda un valor JSON en AsyncStorage.
 */
export async function guardarJson<T>(clave: string, valor: T): Promise<void> {
  await AsyncStorage.setItem(clave, JSON.stringify(valor));
}
